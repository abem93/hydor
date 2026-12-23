import { useEffect, useState } from 'react';
import type { OpenRouterRole } from '@shared/model-picks';
import type { ImageModel, ImagesState } from '@shared/images';
import type { AudioModel, VideoModel, VideosState } from '@shared/media';
import { api, put } from '../../lib/api';
import { toastError } from '../../lib/store';

/** What a model that makes things costs, in words: an image, a song, a second. */
const usd = (n: number) => (n >= 0.095 ? n.toFixed(2) : String(Number(n.toPrecision(1))));

/** A sound model's price as it is sold: a song, a second, or about a minute of speech. */
const audioPrice = (m: AudioModel) => (m.free ? 'Free' : m.perSong ? `$${usd(m.perSong)} a song` : m.perSecond ? `$${usd(m.perSecond)} a second` : m.perMinute ? `about $${usd(m.perMinute)} a minute of speech` : undefined);

interface MediaInfo {
  label: string;
  price?: string;
}

/** The models that make pictures, music, voices and videos, as their own lists describe them, and which is in use. */
export function useTourMedia(step: string, connected: boolean) {
  // Start one step ahead with a connected account. Back keeps both prices and choices.
  const [visited, setVisited] = useState(false);
  useEffect(() => {
    if (step === 'openrouter' || step === 'media') setVisited(true);
  }, [step]);
  const enabled = visited && connected;
  const [using, setUsing] = useState<Partial<Record<Exclude<OpenRouterRole, 'text'>, string>>>({});
  const [info, setInfo] = useState<Record<string, MediaInfo>>({});
  const [audio, setAudio] = useState(true);
  useEffect(() => {
    if (!enabled) return;
    let alive = true;
    api<ImagesState>('/api/images/settings').then(
      (s) => alive && setUsing((u) => ({ image: s.using, ...u })),
      () => {},
    );
    api<VideosState>('/api/videos/settings').then(
      (s) => alive && setUsing((u) => ({ video: s.using, ...u })),
      () => {},
    );
    api<{ usingMusic?: string; usingSpeech?: string }>('/api/audio/settings').then(
      (s) => alive && setUsing((u) => ({ music: s.usingMusic, speech: s.usingSpeech, ...u })),
      () => alive && setAudio(false),
    );
    const add = (list: { id: string; label: string; price?: string }[]) => alive && setInfo((m) => ({ ...m, ...Object.fromEntries(list.map((x) => [x.id, { label: x.label, price: x.price }])) }));
    api<{ models: ImageModel[] }>('/api/images/models?q=seedream').then(
      (r) => add(r.models.map((m) => ({ id: m.id, label: m.label, price: m.perImage ? `about $${usd(m.perImage)} a picture` : undefined }))),
      () => {},
    );
    api<{ models: VideoModel[] }>('/api/videos/models?q=seedance').then(
      (r) => add(r.models.map((m) => ({ id: m.id, label: m.label, price: m.perSecond ? `$${usd(m.perSecond)} a second` : undefined }))),
      () => {},
    );
    for (const kind of ['music', 'speech'])
      api<{ models: AudioModel[] }>(`/api/audio/models?kind=${kind}`).then(
        (r) => add(r.models.map((m) => ({ id: m.id, label: m.label, price: audioPrice(m) }))),
        () => {},
      );
    return () => {
      alive = false;
    };
  }, [enabled]);
  const use = (role: Exclude<OpenRouterRole, 'text'>, id: string) => {
    setUsing((u) => ({ ...u, [role]: id }));
    const done = (p: Promise<unknown>) => p.catch(toastError);
    if (role === 'image') done(put('/api/images/settings', { model: id }));
    else if (role === 'video') done(put('/api/videos/settings', { model: id }));
    else done(put('/api/audio/settings', { [role]: id }));
  };
  return { using, info, use, audio };
}

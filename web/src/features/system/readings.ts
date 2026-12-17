import { useEffect, useState } from 'react';
import type { SystemInfo, SystemSample } from '@shared/types';
import { LOCALE } from '../../i18n/locale';
import { api } from '../../lib/api';
import { useSystemLive } from '../../lib/store';
import { live } from '../../lib/ws';

export function uptime(seconds: number) {
  const unit = (n: number, name: string) => n.toLocaleString(LOCALE, { style: 'unit', unit: name, unitDisplay: 'narrow' });
  const days = Math.floor(seconds / 86400);
  const hours = Math.floor((seconds / 3600) % 24);
  const minutes = Math.floor((seconds / 60) % 60);
  if (days) return `${unit(days, 'day')} ${unit(hours, 'hour')}`;
  return hours ? `${unit(hours, 'hour')} ${unit(minutes, 'minute')}` : unit(minutes, 'minute');
}

// Keep the last good readings during outages. A slow request never races the next poll or a manual retry.
export function useMonitorData<T>(path: string | null, interval: number) {
  const [data, setData] = useState<T | null>(null);
  const [failed, setFailed] = useState(false);
  const [attempt, setAttempt] = useState(0);
  const [retrying, setRetrying] = useState(false);
  useEffect(() => {
    if (!path) return;
    let pending: AbortController | undefined;
    let stopped = false;
    const load = async () => {
      if (pending || document.hidden) return;
      const request = new AbortController();
      pending = request;
      const timeout = setTimeout(() => request.abort(), 20_000);
      try {
        const next = await api<T>(path, { signal: request.signal });
        if (!stopped) {
          if (next) setData(next);
          setFailed(!next);
        }
      } catch {
        if (!stopped) setFailed(true);
      } finally {
        clearTimeout(timeout);
        pending = undefined;
        if (!stopped) setRetrying(false);
      }
    };
    void load();
    document.addEventListener('visibilitychange', load);
    const timer = setInterval(load, interval);
    return () => {
      stopped = true;
      document.removeEventListener('visibilitychange', load);
      pending?.abort();
      clearInterval(timer);
    };
  }, [path, interval, attempt]);
  const retry = () => {
    setRetrying(true);
    setAttempt((n) => n + 1);
  };
  return { data, failed, retry, retrying };
}

/** The socket streams samples. The snapshot includes processes, uptime and free space on disk. */
export function useSystemReadings(interval: number) {
  const { data, failed, retry, retrying } = useMonitorData<{ info: SystemInfo; history: SystemSample[] }>('/api/system', interval);
  const samples = useSystemLive((s) => s.samples);
  useEffect(() => live.sub('@system'), []);
  useEffect(() => {
    const history = data?.history;
    if (!history?.length) return;
    const store = useSystemLive.getState();
    // A sample may have arrived while the snapshot was on its way.
    const latest = history[history.length - 1].t;
    store.reset([...history, ...store.samples.filter((s) => s.t > latest)]);
  }, [data]);

  const unavailable = failed || (data && (!data.info || !data.history?.length));
  return { info: data?.info, samples, unavailable, retry, retrying };
}

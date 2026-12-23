import type { AnswerUiSpec } from './types.ts';

// Six original 16 × 24 pixel frames of a bouncing sprite, so the gallery can play offline.
const hopSheet =
  'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAGAAAAAYCAYAAAAF6fiUAAABOklEQVR42mNgGAWjYBSMggEDjIPNQRo+yf8JqbmxZS7jcIkAlsEW+BK+agxZbg5Y5aftOgBlJf8fLpHAONgCn1jwYvOtYZETmIaKQ69PXYtCjxZBdC7DNbODUejhUoew0KIYGagyfCjWISzU9jyqR7EDiDrqBsJA2z/o64CBLsMHax3CMtjKcFqBgbafqAgYie3wga7EWYZ6GTrUK3GiK+HrU9cyaGYHw2lqA4iHiOuM0aITNlAJkOgIoEcZCouEwdiOJzYBklqEsQy2FExu4NI6BxGTAMkpwliGUwoeSPvJLcJYaBMIAwcGa8MAVxHGhOzwF5tvEWXYcBmJRI84WvofVxGGkgO43j1jeLGZsGFc755hFTey8vxPrIPOHdvOONj0U+J/cusgFmIDd6QASvxPaQIeBaNg5AEAdv4VpYJPfJQAAAAASUVORK5CYII=';

export const GAMES: AnswerUiSpec[] = [
  {
    id: 'game-tuner',
    title: 'Game tuner',
    group: 'code',
    use: 'Adjust game parameters with sliders and put the chosen values in the message box.',
    keywords: 'gameplay tune mechanics physics parameter tuning movement sliders',
    shape: '{ title?: string, parameters: { name: string, value: number, min: number, max: number, step?: number, unit?: string }[] }',
    example: {
      title: 'Glider movement',
      parameters: [
        { name: 'Cruise speed', value: 120, min: 40, max: 200, step: 5, unit: 'px/s' },
        { name: 'Turn rate', value: 90, min: 30, max: 180, step: 5, unit: '°/s' },
        { name: 'Drag', value: 0.3, min: 0, max: 1, step: 0.05 },
      ],
    },
  },
  {
    id: 'sprite-inspector',
    title: 'Sprite inspector',
    group: 'code',
    use: 'Play or scrub individual sprite images or cells of a sprite sheet. Overlay the previous frame to compare motion.',
    keywords: 'animation spritesheet atlas onion skin frames playback scrub pixel art',
    shape: `{ title?: string, frames: { image: image, label?: string, duration?: number }[] } // up to 512 frames, duration in milliseconds
{ title?: string, sheet: image, columns: number, rows: number, count?: number, duration?: number } // equally sized cells in row-major order, up to 512 frames`,
    example: { title: 'Spring hop', sheet: hopSheet, columns: 6, rows: 1, duration: 140 },
  },
  {
    id: 'game-balance',
    title: 'Game balance',
    group: 'code',
    use: 'Change level, attack growth, defense and target health to compare damage per turn and turns to defeat an opponent.',
    keywords: 'game balance progression combat simulation difficulty damage scaling encounter',
    shape: '{ title?: string, level?: number, health?: number, attack?: number, defense?: number, growth?: number }',
    example: { title: 'Gate sentinel', level: 3, health: 100, attack: 20, defense: 5, growth: 2 },
  },
  {
    id: 'game-replay',
    title: 'Game replay',
    group: 'code',
    use: 'Scrub a recorded playtest, inspect the input and evidence for each frame, or jump to a failure.',
    keywords: 'game replay playtest debug timeline failure assertion input screenshot evidence',
    shape: '{ title?: string, frames: { label?: string, input?: string, failure?: string, evidence?: string, image?: image }[] }',
    example: {
      title: 'Moving platform test',
      frames: [
        { label: 'Approach', input: 'Right', evidence: 'Ground contact true' },
        { label: 'Takeoff', input: 'Jump', evidence: 'Vertical speed −180 px/s' },
        { label: 'Landing', failure: 'Platform contact missing', evidence: 'Feet crossed the platform by 2 px' },
      ],
    },
  },
  {
    id: 'game-scene',
    title: 'Game scene',
    group: 'code',
    use: 'Select an entity in a scene and inspect its components and property values.',
    keywords: 'game scene inspector entities components hierarchy transforms properties',
    shape: '{ title?: string, entities: { name: string, properties: Record<string, string | number | boolean> }[] }',
    example: {
      title: 'Lift station',
      entities: [
        { name: 'Lift', properties: { x: 40, y: 96, speed: 24, active: true } },
        { name: 'Call switch', properties: { x: 12, y: 100, target: 'Lift', active: false } },
      ],
    },
  },
  {
    id: 'game-dialogue',
    title: 'Game dialogue',
    group: 'code',
    use: 'Play through a branching conversation, choose responses and restart at the opening line.',
    keywords: 'game narrative branching dialogue choices conversation tree NPC',
    shape: '{ title?: string, start: string, nodes: { id: string, speaker?: string, text: string, choices?: { text: string, next: string }[] }[] }',
    example: {
      title: 'The ferry crossing',
      start: 'dock',
      nodes: [
        {
          id: 'dock',
          speaker: 'Ferryman',
          text: 'The tide turns soon. Are you crossing?',
          choices: [
            { text: 'Board the ferry', next: 'sail' },
            { text: 'Wait on shore', next: 'wait' },
          ],
        },
        { id: 'sail', speaker: 'Ferryman', text: 'Mind the rope as we cast off.' },
        { id: 'wait', speaker: 'Ferryman', text: 'I’ll be back at low tide.' },
      ],
    },
  },
  {
    id: 'game-level',
    title: 'Game level editor',
    group: 'code',
    use: 'Choose a tile, tap or drag across the grid to paint a level, then export the edited map as JSON.',
    keywords: 'game level editor grid tiles tilemap layout paint palette export',
    shape: '{ title?: string, grid: string[], tiles: { id: string, name: string }[] } // one character per tile ID, one string per row, up to 32 × 32',
    example: {
      title: 'Footbridge',
      grid: ['########', '#..~~..#', '#......#', '#..~~..#', '########'],
      tiles: [
        { id: '#', name: 'Wall' },
        { id: '.', name: 'Trail' },
        { id: '~', name: 'Water' },
      ],
    },
  },
  {
    id: 'game-animation',
    title: 'Animation states',
    group: 'code',
    use: 'Inspect an animation state machine and trigger outgoing transitions to preview the next state.',
    keywords: 'game animation controller state machine transitions animator triggers conditions',
    shape: '{ title?: string, start: string, states: { id: string, name?: string, clip?: string }[], transitions: { from: string, to: string, trigger: string }[] }',
    example: {
      title: 'Courier movement',
      start: 'idle',
      states: [
        { id: 'idle', name: 'Standing', clip: 'idle-loop' },
        { id: 'run', name: 'Running', clip: 'stride-loop' },
        { id: 'leap', name: 'Airborne', clip: 'jump-rise' },
      ],
      transitions: [
        { from: 'idle', to: 'run', trigger: 'Move' },
        { from: 'run', to: 'idle', trigger: 'Stop' },
        { from: 'run', to: 'leap', trigger: 'Jump' },
        { from: 'leap', to: 'idle', trigger: 'Land' },
      ],
    },
  },
  {
    id: 'game-profile',
    title: 'Game frame profiler',
    group: 'code',
    use: 'Inspect frame times against a render budget, find the slowest frame and break it down by subsystem.',
    keywords: 'game performance profiling fps frame time budget stutter bottleneck p95 render CPU GPU',
    shape: '{ title?: string, budget?: number, frames: { label?: string, ms: number, parts?: Record<string, number> }[] } // budget, frame time and subsystem times in milliseconds',
    example: {
      title: 'Market square capture',
      budget: 16.67,
      frames: [
        { label: 'Camera pan', ms: 12, parts: { Update: 3, Render: 9 } },
        { label: 'Crowd enters', ms: 25, parts: { Update: 14, Render: 11 } },
        { label: 'Crowd settles', ms: 15, parts: { Update: 5, Render: 10 } },
      ],
    },
  },
];

export const SCHEDULED_TASKS_PATH = '/settings?s=tasks';

export function scheduledPage(path: string, search: string): boolean {
  return path === '/agents/schedules' || (path === '/settings' && new URLSearchParams(search).get('s') === 'tasks');
}

/** A presentation hint, never a native permission check. */
export const immediateRailMarker = (userAgent: string): boolean => /\bHydorTauri\/\d/.test(userAgent);

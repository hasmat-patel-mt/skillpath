// Tiny localStorage-backed progress store shared by every page.
const KEY = 'astrostar:completed';

export function getCompleted(): string[] {
  try {
    const raw = localStorage.getItem(KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed.filter((x) => typeof x === 'string') : [];
  } catch {
    return [];
  }
}

function save(ids: string[]) {
  try {
    localStorage.setItem(KEY, JSON.stringify(ids));
  } catch {
    /* private mode / storage full: progress just won't persist */
  }
  document.dispatchEvent(new CustomEvent('progress:change', { detail: ids }));
}

export function isCompleted(id: string) {
  return getCompleted().includes(id);
}

export function setCompleted(id: string, done: boolean) {
  const set = new Set(getCompleted());
  if (done) set.add(id);
  else set.delete(id);
  save([...set]);
}

/** Re-run `fn` whenever progress changes (this tab or another one). */
export function onProgress(fn: (completed: string[]) => void) {
  const run = () => fn(getCompleted());
  run();
  document.addEventListener('progress:change', run);
  window.addEventListener('storage', (e) => e.key === KEY && run());
}

/**
 * Paint progress onto the page. The header carries `data-lesson-ids` (every Astro
 * lesson id, from the server) so its count stays right on any page. A course keeps
 * its own count by wrapping it in `data-scope-ids`.
 *  - [data-lesson-check="id"]   gets `data-done` when complete
 *  - [data-progress-count]      shows the number completed
 *  - [data-progress-bar]        gets its width set
 *  - [data-module-count="mod"]  shows "done/total" for a module
 */
export function paintProgress(completed: string[]) {
  const split = (ids?: string) => (ids ?? '').split(',').filter(Boolean);
  const all = split(document.querySelector<HTMLElement>('[data-lesson-ids]')?.dataset.lessonIds);
  const done = new Set(completed);
  const idsFor = (el: Element) => {
    const scope = el.closest<HTMLElement>('[data-scope-ids]');
    return scope ? split(scope.dataset.scopeIds) : all;
  };
  const countDone = (ids: string[]) => ids.filter((id) => done.has(id)).length;

  document.querySelectorAll<HTMLElement>('[data-lesson-check]').forEach((el) => {
    el.toggleAttribute('data-done', done.has(el.dataset.lessonCheck!));
  });

  document.querySelectorAll<HTMLElement>('[data-progress-count]').forEach((el) => (el.textContent = String(countDone(idsFor(el)))));
  document.querySelectorAll<HTMLElement>('[data-progress-bar]').forEach((el) => {
    const ids = idsFor(el);
    const n = countDone(ids);
    el.style.width = ids.length ? `${(n / ids.length) * 100}%` : '0%';
    el.closest('[role="progressbar"]')?.setAttribute('aria-valuenow', String(n));
  });

  document.querySelectorAll<HTMLElement>('[data-module-count]').forEach((el) => {
    const mod = el.dataset.moduleCount!;
    const checks = [...document.querySelectorAll<HTMLElement>(`[data-module="${mod}"] [data-lesson-check]`)];
    // A lesson can be listed more than once on a page, so count each id once.
    const ids = [...new Set(checks.map((c) => c.dataset.lessonCheck!))];
    el.textContent = `${countDone(ids)}/${ids.length}`;
  });
}

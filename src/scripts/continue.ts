// Turns "Start lesson 1" into "Continue" once a visitor has finished a lesson.
import { onProgress } from './progress';

const button = document.querySelector<HTMLAnchorElement>('[data-continue]');
if (button) {
  const ids = (button.dataset.ids ?? '').split(',');
  const base = button.dataset.base ?? '/courses/';
  onProgress((completed) => {
    const done = new Set(completed);
    const next = ids.findIndex((id) => !done.has(id));
    const started = ids.some((id) => done.has(id));
    const index = next < 0 ? 0 : next;
    button.href = base + ids[index] + '/';
    button.querySelector('span')!.textContent = !started ? 'Start lesson 1' : next < 0 ? 'Revise from lesson 1' : `Continue with lesson ${index + 1}`;
    // open the module that holds that lesson
    const item = document.querySelector(`[data-lesson-check="${ids[index]}"]`);
    if (started) item?.closest('details.module')?.setAttribute('open', '');
  });
}

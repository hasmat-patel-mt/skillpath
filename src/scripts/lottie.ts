// Plays the Lottie animations. The player is only downloaded when a page shows one.
import type { AnimationItem } from 'lottie-web';

const loaded = new WeakMap<HTMLElement, Promise<AnimationItem>>();

async function load(el: HTMLElement) {
  const { default: lottie } = await import('lottie-web/build/player/lottie_light');
  const animation = lottie.loadAnimation({ container: el, renderer: 'svg', loop: false, autoplay: false, path: el.dataset.lottie! });
  await new Promise((done) => animation.addEventListener('DOMLoaded', done));
  return animation;
}

/** Play once from the start. With reduced motion, show the finished picture instead. */
export async function playLottie(el: HTMLElement) {
  if (!loaded.has(el)) loaded.set(el, load(el));
  const animation = await loaded.get(el)!;
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) animation.goToAndStop(animation.totalFrames - 1, true);
  else animation.goToAndPlay(0, true);
}

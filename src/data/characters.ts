/**
 * The character for each course, shown on its card. They are our own drawings:
 * `tools/characters/render.mjs` makes the pictures in `src/assets/characters`.
 */
import type { ImageMetadata } from 'astro';

// the colour behind each one, keyed by the last part of the course's address
const TINTS: Record<string, string> = {
  'from-html': '#ffc814', wordpress: '#1c93c4', 'wordpress-acf': '#14b8a0', 'front-end': '#ff6f52',
  typescript: '#2f7de0', react: '#27d0f0', nextjs: '#4a5268', astro: '#ff7d22',
  'react-native': '#8257f0', threejs: '#4046a8', 'shopify-store': '#4cc232', webflow: '#4b55ff',
  python: '#1fae62', 'full-stack': '#5566ee', 'system-design': '#ff9a0d', 'software-engineering': '#c07f4c',
  'ai-javascript': '#e53bbc', 'ai-engineering': '#9a5cff', 'fde-engineering': '#83b32a', 'ui-design': '#2f9bff',
  'figma-web': '#ff5b36', 'ai-web-design': '#ff6fb0', 'brand-design': '#f2265e', 'product-design': '#9ccc12',
  english: '#4b6bff', // the character is white, so it stands on blue
};

const pictures = import.meta.glob<{ default: ImageMetadata }>('../assets/characters/*.webp', { eager: true });

/** Nothing comes back for a course that has no character yet; its card simply shows none. */
export function characterFor(id: string) {
  const image = pictures[`../assets/characters/${id}.webp`]?.default;
  return image ? { image, tint: TINTS[id] ?? '#4b6bff' } : undefined;
}

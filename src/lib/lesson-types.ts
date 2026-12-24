// The lesson types offered in the Studio, with how the site labels them.
export const LESSON_TYPES = {
  text: { label: 'Reading', icon: 'iconoir:journal-page' },
  video: { label: 'Video', icon: 'iconoir:play' },
  audio: { label: 'Audio', icon: 'iconoir:headset' },
  pdf: { label: 'PDF', icon: 'iconoir:page' },
  embed: { label: 'Live example', icon: 'iconoir:code' },
  assignment: { label: 'Assignment', icon: 'iconoir:edit-pencil' },
} as const;

/** A YouTube or Vimeo page address turned into its player address, or nothing for other links. */
export function playerUrl(address: string) {
  const url = new URL(address);
  const host = url.hostname.replace(/^www\./, '');
  const youtube =
    host === 'youtu.be'
      ? url.pathname.slice(1)
      : host === 'youtube.com'
        ? (url.searchParams.get('v') ?? url.pathname.match(/^\/(?:shorts|embed)\/([\w-]+)/)?.[1])
        : undefined;
  if (youtube) return `https://www.youtube-nocookie.com/embed/${youtube}`;
  const vimeo = host === 'vimeo.com' ? url.pathname.match(/^\/(\d+)/)?.[1] : undefined;
  return vimeo ? `https://player.vimeo.com/video/${vimeo}` : undefined;
}

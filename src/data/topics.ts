// Icons and colours for the drawn tiles on the home page.
export const MODULE_ART: Record<string, { icon: string; tint: string }> = {
  foundations: { icon: 'ph:rocket-launch', tint: '#3a5bea' },
  building: { icon: 'ph:layout', tint: '#7c4dde' },
  content: { icon: 'ph:database', tint: '#0f8f80' },
  interactivity: { icon: 'ph:lightning', tint: '#d9661f' },
  cms: { icon: 'ph:cloud', tint: '#d03f74' },
};

export const LESSON_ICONS: Record<string, string> = {
  'astro-components': 'ph:puzzle-piece',
  'component-props': 'ph:brackets-curly',
  'layouts-and-slots': 'ph:layout',
  'dynamic-routes': 'ph:signpost',
  'content-collections': 'ph:stack',
  islands: 'ph:lightning',
  styling: 'ph:palette',
  'view-transitions': 'ph:browser',
  actions: 'ph:file-code',
  'images-and-assets': 'ph:images',
  'project-structure': 'ph:folders',
  'install-and-setup': 'ph:terminal-window',
};

/** The eight lessons shown under "Popular topics". */
export const POPULAR = ['astro-components', 'layouts-and-slots', 'dynamic-routes', 'content-collections', 'islands', 'styling', 'view-transitions', 'actions'];

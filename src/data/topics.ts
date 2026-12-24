// Icons and colours for the drawn tiles on the home page.
export const MODULE_ART: Record<string, { icon: string; tint: string }> = {
  foundations: { icon: 'iconoir:rocket', tint: '#3a5bea' },
  building: { icon: 'iconoir:view-grid', tint: '#7c4dde' },
  content: { icon: 'iconoir:database', tint: '#0f8f80' },
  interactivity: { icon: 'iconoir:flash', tint: '#d9661f' },
  cms: { icon: 'iconoir:cloud', tint: '#d03f74' },
};

export const LESSON_ICONS: Record<string, string> = {
  'astro-components': 'iconoir:puzzle',
  'component-props': 'iconoir:code-brackets',
  'layouts-and-slots': 'iconoir:view-grid',
  'dynamic-routes': 'iconoir:path-arrow',
  'content-collections': 'iconoir:multiple-pages',
  islands: 'iconoir:flash',
  styling: 'iconoir:palette',
  'view-transitions': 'iconoir:app-window',
  actions: 'iconoir:page',
  'images-and-assets': 'iconoir:media-image',
  'project-structure': 'iconoir:folder',
  'install-and-setup': 'iconoir:terminal',
};

/** The eight lessons shown under "Popular topics". */
export const POPULAR = ['astro-components', 'layouts-and-slots', 'dynamic-routes', 'content-collections', 'islands', 'styling', 'view-transitions', 'actions'];

---
title: Multiple languages
description: Serve your site in several languages with Astro's built-in i18n routing.
module: building
order: 5
minutes: 8
level: Intermediate
quiz:
  - question: Where do the translated pages for French go, if fr is a configured locale?
    options:
      - src/pages/fr/
      - src/fr/
      - public/fr/
      - src/layouts/fr/
    answer: 0
  - question: With default settings, what address does the default language use?
    options:
      - It always starts with the language code
      - It has no language prefix
      - It needs a query string
      - It uses a different domain
    answer: 1
  - question: What does Astro.currentLocale give you?
    options:
      - The country the visitor is connecting from
      - The locale of the page being rendered
      - The time zone of the server that built the page
      - A translated copy of the current page's content
    answer: 1
    explain: Astro handles the routing. You still write the translations.
---

**Internationalisation** (i18n) means offering your site in more than one language. Astro organises the addresses. You provide the translated text.

## Configure the languages

```js
export default defineConfig({
  i18n: {
    locales: ['en', 'fr'],
    defaultLocale: 'en',
  },
});
```

## Folders

```text
src/pages/
  about.astro       -> /about/
  fr/
    about.astro     -> /fr/about/
```

The folder name matches the locale. The default language has no prefix unless you set `routing.prefixDefaultLocale: true`.

## Link between them

```astro
---
import { getRelativeLocaleUrl } from 'astro:i18n';
const lang = Astro.currentLocale ?? 'en';
---

<nav aria-label="Language">
  <a href={getRelativeLocaleUrl('en', 'about')} hreflang="en">English</a>
  <a href={getRelativeLocaleUrl('fr', 'about')} hreflang="fr">Français</a>
</nav>

<p>You are reading: {lang}</p>
```

Set the same value on your page element, `<html lang={lang}>`, so screen readers use the right voice.

## Translated strings

For short labels, a small object is enough:

```ts
export const ui = {
  en: { greeting: 'Hello' },
  fr: { greeting: 'Bonjour' },
} as const;
```

## Missing pages

`fallback` sends visitors to another language when a page isn't translated yet:

```js
i18n: {
  locales: ['en', 'fr'],
  defaultLocale: 'en',
  fallback: { fr: 'en' },
}
```

Reference: [Internationalization](https://docs.astro.build/en/guides/internationalization/) in the Astro docs.

## Key takeaways

- List your languages in `i18n` and mirror them as folders.
- Build links with `getRelativeLocaleUrl`.
- Set the `lang` attribute on every page.

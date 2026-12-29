---
title: "Offline apps and browser features"
description: "Use what the browser offers, and ask before you use it."
order: 14
minutes: 17
level: "Advanced"
quiz:
  - question: "What can a service worker do?"
    options: ["Answer requests when there is no network", "Change the HTML of other websites", "Read files anywhere on the computer"]
    answer: 0
    explain: "It sits between your page and the network."
  - question: "When should you ask for location or notifications?"
    options: ["When the user does something that needs it", "As soon as the page starts to load", "Every time the user scrolls down"]
    answer: 0
    explain: "Unexpected prompts are usually refused."
  - question: "Which storage suits large structured data?"
    options: ["IndexedDB", "A cookie", "The page title"]
    answer: 0
    explain: "localStorage is small and blocks the page while it works."
task: "Make a small page open with the network switched off, using a service worker and a cache."
solution: |
  self.addEventListener('install', (event) => {
    event.waitUntil(caches.open('v1').then((cache) => cache.addAll(['/', '/style.css'])));
  });
  self.addEventListener('fetch', (event) => {
    event.respondWith(fetch(event.request).catch(() => caches.match(event.request)));
  });
---

Browsers can do much of what installed apps do.

## Installable and offline

A **progressive web app** has a manifest, which describes its name and icons, and usually a **service worker** for offline use.

```json
{ "name": "Study tracker", "short_name": "Study", "start_url": "/", "display": "standalone" }
```

```js
if ('serviceWorker' in navigator) navigator.serviceWorker.register('/sw.js');
```

Service workers need HTTPS or `localhost`. A careless cache can keep showing an old version, so plan how to update it.

## Useful features

Storage and IndexedDB, clipboard, notifications, location, camera and microphone, payments, and passkeys through the Credentials API. The English practice pages on this site use storage, speech and the microphone.

## Be a good guest

Check that a feature exists, ask at the moment it is useful, and keep the page working if the answer is no.

## Worked example

An offline page. `index.html` registers the worker with `navigator.serviceWorker.register('/sw.js')`, and `offline.html` says you are offline. `sw.js`:

```js
const CACHE = 'rooms-v1'; // change the number when the files change

self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(CACHE).then((cache) => cache.addAll(['/offline.html'])));
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((names) => Promise.all(names.filter((name) => name !== CACHE).map((name) => caches.delete(name)))),
  );
});

// pages come from the network; with no network, show the offline page
self.addEventListener('fetch', (event) => {
  if (event.request.mode !== 'navigate') return;
  event.respondWith(fetch(event.request).catch(() => caches.match('/offline.html')));
});
```

Serve the folder on `localhost`, load it once, stop the server and reload: your offline page appears.

The manifest that makes it installable:

```json
{
  "name": "Harbor Rooms",
  "short_name": "Rooms",
  "start_url": "/",
  "display": "standalone",
  "background_color": "#ffffff",
  "theme_color": "#2358da",
  "icons": [
    { "src": "/icon-192.png", "sizes": "192x192", "type": "image/png" },
    { "src": "/icon-512.png", "sizes": "512x512", "type": "image/png" }
  ]
}
```

## Common mistakes

| Mistake | What to do instead |
|---|---|
| Old pages shown for ever | Change the cache name and delete old caches. |
| Testing from a file address | Workers need `localhost` or HTTPS. |
| Caching private replies | Cache only what is safe for anyone using that device. |

## Key takeaways

- Detect features before using them.
- Ask politely, and handle refusal.
- Version your caches.

// Eenvoudige service worker: nodig om de app te installeren (en voor "Delen" op Android).
// Hij slaat niets op; alles komt gewoon van internet.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', () => {});

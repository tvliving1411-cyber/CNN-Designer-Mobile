'use strict';
const scope = self.registration.scope;
const prefix = 'cnn-mobile-shell:' + scope + ':';
const cacheName = prefix + '0.7.0';
const assets = ['index.html','manifest.webmanifest','icon-192.png','icon-512.png','icon-maskable.png'].map(p=>new URL(p,scope).href);
const entry = assets[0];
self.addEventListener('install', event => {
  event.waitUntil(caches.open(cacheName).then(cache=>cache.addAll(assets.map(url=>new Request(url,{cache:'reload'})))).then(()=>self.skipWaiting()));
});
self.addEventListener('activate', event => {
  event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith(prefix)&&k!==cacheName).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));
});
self.addEventListener('fetch', event => {
  const req=event.request;
  if(req.method!=='GET')return;
  const url=new URL(req.url);
  if(url.origin!==self.location.origin)return;
  // Cache only program assets, never imported data or geolocation.
  if(req.mode==='navigate'&&(url.href===scope||url.href===entry)){
    event.respondWith(caches.open(cacheName).then(cache=>cache.match(entry)).then(hit=>hit||fetch(req)));
  } else if(assets.includes(url.href)){
    event.respondWith(caches.open(cacheName).then(cache=>cache.match(req)).then(hit=>hit||fetch(req)));
  }
});

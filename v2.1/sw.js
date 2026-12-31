'use strict';
const CACHE='wanfang-pilot-v21-shell-2.1.0';
const FILES=['./','./index.html','./style.css','./app.js','./manifest.webmanifest','./icon.svg','./icon-192.png','./icon-512.png'];
self.addEventListener('install',event=>event.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting())));
self.addEventListener('activate',event=>event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('wanfang-pilot-v21-shell-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('message',event=>{if(event.data==='check'&&event.ports[0])event.waitUntil(caches.open(CACHE).then(c=>Promise.all(FILES.map(f=>c.match(f)))).then(rs=>event.ports[0].postMessage(rs.every(Boolean))).catch(()=>event.ports[0].postMessage(false)))});
self.addEventListener('fetch',event=>{let u=new URL(event.request.url),scope=new URL(self.registration.scope);if(event.request.method!=='GET'||u.origin!==scope.origin||!u.href.startsWith(scope.href))return;event.respondWith((async()=>{let c=await caches.open(CACHE);const cached=await c.match(event.request,{ignoreSearch:true});if(cached)return cached;if(event.request.mode==='navigate'){try{return await fetch(event.request)}catch{return (await c.match('./index.html'))||Response.error()}}return fetch(event.request)})())});

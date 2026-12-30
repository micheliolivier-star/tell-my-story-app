const C='tms-r8-onboarding-review',L=['./', 'manifest.json', 'icone-180.png', 'polices/amiri.woff2', 'polices/dm-ext.woff2', 'polices/dm-latin.woff2', 'polices/fig-ext-400.woff2', 'polices/fig-ext-600.woff2', 'polices/fig-latin-400.woff2', 'polices/fig-latin-600.woff2', 'polices/noto-400.woff2', 'polices/noto-600.woff2'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(L)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('tms-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const q=e.request;if(q.method!=='GET'||new URL(q.url).origin!==location.origin)return;
if(q.mode==='navigate')e.respondWith(fetch(q).then(r=>{if(r.ok){const x=r.clone();e.waitUntil(caches.open(C).then(c=>c.put('./',x)))}return r}).catch(()=>caches.match('./')));
else e.respondWith(caches.match(q).then(r=>r||fetch(q)))});

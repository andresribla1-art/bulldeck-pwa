/* BullDeck service worker · cache versionada por contenido (bbafda3637) · 100 % local, sin red de terceros */
var V="bulldeck-bbafda3637",CORE=["./", "index.html", "diagnostico.html", "manifest.webmanifest", "icons/apple-touch-icon-120.png", "icons/apple-touch-icon-152.png", "icons/apple-touch-icon-167.png", "icons/apple-touch-icon.png", "icons/favicon-32.png", "icons/icon-192.png", "icons/icon-384.png", "icons/icon-512.png", "icons/icon.svg", "icons/maskable-512.png"];
self.addEventListener("install",function(e){e.waitUntil(caches.open(V).then(function(c){return c.addAll(CORE.map(function(u){return new Request(u,{cache:"reload"})}))}))});
self.addEventListener("activate",function(e){e.waitUntil(caches.keys().then(function(ks){return Promise.all(ks.filter(function(k){return k.indexOf("bulldeck-")==0&&k!==V}).map(function(k){return caches.delete(k)}))}).then(function(){return self.clients.claim()}))});
self.addEventListener("message",function(e){var d=e.data||{};if(d.t==="skip")self.skipWaiting()});
self.addEventListener("fetch",function(e){var r=e.request;if(r.method!=="GET")return;var u=new URL(r.url);if(u.origin!==location.origin)return;
if(r.mode==="navigate"&&/(\/|\/index\.html)$/.test(u.pathname)){/* shell instantaneo desde cache; ?a=add y ?src= comparten el mismo documento */
e.respondWith(caches.open(V).then(function(c){return c.match("index.html",{ignoreSearch:true}).then(function(m){return m||fetch(r)})}).catch(function(){return fetch(r)}));return}
e.respondWith(caches.match(r,{ignoreSearch:true}).then(function(m){return m||fetch(r).then(function(n){if(n&&n.ok){var cp=n.clone();caches.open(V).then(function(c){c.put(r,cp)})}return n})}))});

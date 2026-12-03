/* caches only the hub page itself; each trainer has its own service worker */
var V='hub-v1',FILES=['./','index.html','manifest.json','cy-192.png','cn-192.png','hub-192.png','hub-512.png'];
self.addEventListener('install',function(e){e.waitUntil(caches.open(V).then(function(c){return c.addAll(FILES.map(function(f){return new Request(f,{cache:'reload'});}));}).then(function(){return self.skipWaiting();}));});
self.addEventListener('activate',function(e){e.waitUntil(caches.keys().then(function(ks){return Promise.all(ks.filter(function(k){return k.indexOf('hub-')===0&&k!==V;}).map(function(k){return caches.delete(k);}));}).then(function(){return self.clients.claim();}));});
self.addEventListener('fetch',function(e){
  var u=new URL(e.request.url);
  if(u.origin!==location.origin||e.request.method!=='GET')return;
  var p=u.pathname;if(p!=='/'&&p!=='/index.html'&&!/^\/(manifest\.json|cy-192\.png|cn-192\.png|hub-192\.png|hub-512\.png)$/.test(p))return;
  e.respondWith(fetch(e.request,{cache:'no-cache'}).then(function(r){var c=r.clone();caches.open(V).then(function(x){x.put(e.request,c);});return r;}).catch(function(){return caches.match(e.request,{ignoreSearch:true});}));
});

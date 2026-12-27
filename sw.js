const home=new URL('./',self.location.href).href;
const cacheName='knowledgehub-reader-v1-'+home;
self.addEventListener('install',event=>event.waitUntil((async()=>{
 const response=await fetch(home,{cache:'reload'});
 if(!response.ok || !(await response.clone().text()).includes('const embedded=null;'))throw Error('Invalid reader');
 await (await caches.open(cacheName)).put(home,response);
 await self.skipWaiting();
})()));
self.addEventListener('activate',event=>event.waitUntil(self.clients.claim()));
self.addEventListener('fetch',event=>{
 if(event.request.mode!=='navigate'||![home,home+'index.html'].includes(event.request.url))return;
 event.respondWith((async()=>{
  const cache=await caches.open(cacheName);
  const cached=await cache.match(home);
  return cached||fetch(event.request);
 })());
});

// a91b8816054125a4f9ad64d8ed2e71d61af3db36fa7c0533ce57b7ba23324939
const home=new URL('./',self.location.href).href;
const cacheName='knowledgehub-study-v2-'+home;
async function update(){
 const response=await fetch(home,{cache:'no-store'});
 if(!response.ok || !(await response.clone().text()).includes('KnowledgeHub.study.v2'))throw Error('Page unavailable');
 const cache=await caches.open(cacheName);
 await cache.put(home,response.clone());
 return response;
}
self.addEventListener('install',event=>event.waitUntil(update().then(()=>self.skipWaiting())));
self.addEventListener('activate',event=>event.waitUntil(self.clients.claim()));
self.addEventListener('fetch',event=>{
 const url=new URL(event.request.url);
 url.search='';
 if(event.request.mode!=='navigate'||![home,home+'index.html'].includes(url.href))return;
 event.respondWith(update().catch(async()=> (await caches.open(cacheName)).match(home)));
});

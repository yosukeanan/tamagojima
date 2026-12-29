/* すぐに ひらける ように、まず ほぞんした ものを だし、うらで あたらしい ものを とって おく。
   アプリを こうしんしたら、2かいめに ひらいた ときに あたらしく なる */
const C='tamagojima-app-1',F=['./','strokes.js','manifest.webmanifest','icon-192.png','icon-512.png','icon-mask.png'],
/* BGM は なくても あそべる。とれなくても インストールは つづける */
B='bgm.mp3';
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(f=>new Request(f,{cache:'reload'}))).then(()=>c.add(B).catch(()=>{}))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('tamagojima-app-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url),base=new URL('./',self.location).href;if(r.method!=='GET'||!u.href.startsWith(base))return;
const p=u.href.slice(base.length).split(/[?#]/)[0],k=p===''||p==='index.html'?'./':p;if(k!==B&&!F.includes(k))return;
e.respondWith(caches.open(C).then(async c=>{const hit=await c.match(k),net=fetch(new Request(k==='./'?base:r.url,{cache:'no-cache'})).then(async s=>{if(s.ok)await c.put(k,s.clone());return s});if(hit){e.waitUntil(net.catch(()=>{}));return hit}return net}))});

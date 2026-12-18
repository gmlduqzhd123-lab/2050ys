const VERSION='ys2050-19c6a83974c2ea'
const files=["./","index.html","game.js","style.css","manifest.webmanifest","ys-install.js","ys-qr.js","qr.svg","assets/A.webp","assets/B.webp","assets/C.webp","assets/D.webp","assets/E.webp","assets/F.webp","assets/black-OFL.txt","assets/bob.webp","assets/braid.webp","assets/brick.webp","assets/brickN.webp","assets/bun.webp","assets/cast.glb","assets/cloth.webp","assets/clothN.webp","assets/dirt.webp","assets/dirtN.webp","assets/dolsan.webp","assets/face.webp","assets/icon-192.png","assets/icon-512.png","assets/icon-maskable-512.png","assets/leather.webp","assets/leatherN.webp","assets/male.webp","assets/memory0.webp","assets/memory1.webp","assets/memory2.webp","assets/memory3.webp","assets/memory4.webp","assets/memory5.webp","assets/memory6.webp","assets/memory7.webp","assets/memory8.webp","assets/metal.webp","assets/metalN.webp","assets/plaza.webp","assets/quay.webp","assets/road.webp","assets/roadN.webp","assets/rock.webp","assets/rockN.webp","assets/roof.webp","assets/roofN.webp","assets/rust.webp","assets/rustN.webp","assets/sand.webp","assets/sandN.webp","assets/short.webp","assets/sky.webp","assets/skyline.webp","assets/stone.webp","assets/stoneN.webp","assets/three-license.txt","assets/title.woff2","assets/trunk.webp","assets/trunkN.webp","assets/wall.webp","assets/wallN.webp","assets/wood.webp","assets/woodN.webp"]
const base=self.registration.scope
const urls=new Set(files.map(f=>new URL(f,base).href))
self.addEventListener('install',e=>e.waitUntil((async()=>{
 let c=await caches.open(VERSION)
 // Bound connection concurrency. A partial cache never replaces the current release.
 for(let i=0;i<files.length;i+=6)await c.addAll(files.slice(i,i+6).map(path=>new Request(new URL(path,base),{cache:'reload'})))
 // Pages can finish propagating the worker before the JS or shell. Stay on the
 // previous release until the three files come from this same build.
 const expected={"index.html":"44c70574978132b0c261c31c1563458c866ad425b29890c74f5bdc0525858dd8","style.css":"87dc7bf5902b6904f72091f672704d102865167916b01e3899774a734cc71bb1","game.js":"462039c4cebaec5994484e8016e0a8e65d9bc9fa6b5bdad96c864f7851332bc4"}
 for(const [file,hash] of Object.entries(expected)){
  const source=await (await c.match(new URL(file,base).href)).text()
  const bytes=new TextEncoder().encode(source.replace(/\r\n/g,'\n'))
  const digest=await crypto.subtle.digest('SHA-256',bytes)
  if(Array.from(new Uint8Array(digest),n=>n.toString(16).padStart(2,'0')).join('')!==hash){
   await caches.delete(VERSION)
   throw new Error('Inconsistent release: '+file)
  }
 }
 const shell=await c.match(new URL('index.html',base).href)
 await c.put(base,shell)
 await self.skipWaiting()
})()))
self.addEventListener('message',e=>{
 if(e.data==='version')e.source?.postMessage({release:'23.6.0',cache:VERSION})
})
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 for(let key of await caches.keys())if(key.startsWith('ys2050-')&&key!==VERSION)await caches.delete(key)
 await self.clients.claim()
})()))
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET')return
 let u=new URL(e.request.url)
 u.search=''
 if(!urls.has(u.href))return
 e.respondWith((async()=>{
 const match=await (await caches.open(VERSION)).match(u.href)
 return match||fetch(e.request)
 })())
})

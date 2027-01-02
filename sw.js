const VERSION='ys2050-abd049aa24c345'
const files=["./","index.html","game.js","style.css","manifest.webmanifest","ys-install.js","ys-qr.js","qr.svg","assets/A.webp","assets/B.webp","assets/C.webp","assets/D.webp","assets/E.webp","assets/F.webp","assets/archive26.webp","assets/beacon43.mp3","assets/black-OFL.txt","assets/bob.webp","assets/braid.webp","assets/brick.webp","assets/brickN.webp","assets/bun.webp","assets/cast.glb","assets/chase43.mp3","assets/cloth.webp","assets/clothN.webp","assets/dawn43.mp3","assets/dirt.webp","assets/dirtN.webp","assets/dolsan.webp","assets/drive43.mp3","assets/face.webp","assets/fight43.mp3","assets/flight43.mp3","assets/icon-192.png","assets/icon-512.png","assets/icon-maskable-512.png","assets/leather.webp","assets/leatherN.webp","assets/male.webp","assets/memory0.webp","assets/memory1.webp","assets/memory2.webp","assets/memory3.webp","assets/memory4.webp","assets/memory5.webp","assets/memory6.webp","assets/memory7.webp","assets/memory8.webp","assets/metal.webp","assets/metalN.webp","assets/plaza.webp","assets/quay.webp","assets/return32.webp","assets/road.webp","assets/roadN.webp","assets/rock.webp","assets/rockN.webp","assets/roof.webp","assets/roofN.webp","assets/rust.webp","assets/rustN.webp","assets/sand.webp","assets/sandN.webp","assets/shelter43.mp3","assets/short.webp","assets/signal44.webp","assets/sky.webp","assets/skyline.webp","assets/soundscape43.mp3","assets/stone.webp","assets/stoneN.webp","assets/stroll43.mp3","assets/three-license.txt","assets/threeRoofs32.webp","assets/title.woff2","assets/trunk.webp","assets/trunkN.webp","assets/wall.webp","assets/wallN.webp","assets/wood.webp","assets/woodN.webp","assets/yeop43.mp3"]
const base=self.registration.scope
const urls=new Set(files.map(f=>new URL(f,base).href))
self.addEventListener('install',e=>e.waitUntil((async()=>{
 const c=await caches.open(VERSION)
 try{
 // Bound connection concurrency. A partial cache never replaces the current release.
 // 'no-cache' asks the server whether each file changed. The page has just fetched these
 // files, so an unchanged one comes from the browser's copy and is not downloaded twice.
 for(let i=0;i<files.length;i+=6)await c.addAll(files.slice(i,i+6).map(path=>new Request(new URL(path,base),{cache:'no-cache'})))
 // Pages can finish propagating the worker before the JS or shell. Stay on the
 // previous release until the three files come from this same build.
 const expected={"index.html":"9c3ea438c71f936df92a45c2ca87a0e4e8c07fcaa989011573366149141747b4","style.css":"3212e659041d72c54a4d2f41ee2f5b9b3c0af38c44a9f27737bea1bffb53af33","game.js":"8d02bf69d733fc361665580a8dc034a908a527d310bad478b9efe98e24181906"}
 for(const [file,hash] of Object.entries(expected)){
  const source=await (await c.match(new URL(file,base).href)).text()
  const bytes=new TextEncoder().encode(source.replace(/\r\n/g,'\n'))
  const digest=await crypto.subtle.digest('SHA-256',bytes)
  if(Array.from(new Uint8Array(digest),n=>n.toString(16).padStart(2,'0')).join('')!==hash){
   throw new Error('Inconsistent release: '+file)
  }
 }
 const shell=await c.match(new URL('index.html',base).href)
 await c.put(base,shell)
 await self.skipWaiting()
 }catch(error){
  await caches.delete(VERSION)
  throw error
 }
})()))
self.addEventListener('message',e=>{
 if(e.data==='version')e.source?.postMessage({release:'44.6.0',cache:VERSION})
})
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 for(let key of await caches.keys())if(key.startsWith('ys2050-')&&key!==VERSION)await caches.delete(key)
 await self.clients.claim()
 const pages=await self.clients.matchAll({type:'window'})
 for(const page of pages)if(page.url.startsWith(base))page.postMessage({release:'44.6.0',cache:VERSION})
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

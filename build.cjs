const es=require('esbuild'),fs=require('fs'),path=require('path')
let read=f=>fs.readFileSync(f,'utf8')
const skyGrid=Buffer.from(require('./src/airspace43.js').meshHeights43()).toString('base64')
let code=es.buildSync({define:{YS_GROUND43:JSON.stringify(skyGrid)},entryPoints:['src/game.js'],format:'iife',bundle:true,minify:true,write:false,target:'es2020',legalComments:'inline'}).outputFiles[0].text
fs.writeFileSync('game.js',code)
const policy=read('src/cache-worker.txt').replace(/\r\n/g,'\n')
const assets=['./','index.html','game.js','style.css','manifest.webmanifest','ys-install.js','ys-qr.js','qr.svg',...fs.readdirSync('assets').sort().map(f=>'assets/'+f)]
const stable=file=>require('crypto').createHash('sha256').update(read(file).replace(/\r\n/g,'\n')).digest('hex')
const expected=Object.fromEntries(['index.html','style.css','game.js'].map(f=>[f,stable(f)]))
const hash=require('crypto').createHash('sha256').update(policy)
for(const f of assets.slice(1))hash.update(/\.(html|js|css|svg|txt|webmanifest)$/.test(f)?read(f).replace(/\r\n/g,'\n'):fs.readFileSync(f))
fs.writeFileSync('sw.js',policy.replace('__HASH__',hash.digest('hex').slice(0,14)).replace('__FILES__',JSON.stringify(assets)).replace('__EXPECTED__',JSON.stringify(expected)))
if(process.argv.includes('--offline')){
let files={cast:'data:model/gltf-binary;base64,'+fs.readFileSync('assets/cast.glb').toString('base64')}
for(let f of fs.readdirSync('assets').filter(x=>x.endsWith('.webp')&&!(process.argv.includes('--class')&&x==='signal44.webp')))files[f.split('.')[0]]='data:image/webp;base64,'+fs.readFileSync('assets/'+f).toString('base64')
if(!process.argv.includes('--class'))for(const f of fs.readdirSync('assets').filter(x=>x.endsWith('.mp3')))files[f.slice(0,-4)]='data:audio/mpeg;base64,'+fs.readFileSync('assets/'+f).toString('base64')
let css=read('style.css').replace('./assets/title.woff2','data:font/woff2;base64,'+fs.readFileSync('assets/title.woff2').toString('base64'))
let html=read('index.html').replace(/<link rel="(?:manifest|apple-touch-icon)"[^>]*>/g,'').replace(/<script src="\.\/ys-(?:install|qr)\.js" defer><\/script>\n?/g,'').replace('<html lang="ko"','<html class="ys-offline" lang="ko"').replace('<link rel="stylesheet" href="./style.css">',()=>'<style>'+css+'</style>').replace('<script src="./game.js"></script>',()=>'<script>window.files='+JSON.stringify(files)+';\n/*\n'+read('assets/black-OFL.txt')+'\n'+read('assets/three-license.txt')+'\n*/\n'+code.replace(/<\/script>/gi,'<\\/script>')+'</script>')
if(process.argv.includes('--class'))html=html.replace('<script>window.files=','<script>window.classroom20=true;window.files=').replaceAll('2050 뒤틀린 여수','여수 기억 탐험대').replace('<h1>뒤틀린 여수</h1>','<h1>여수 기억 탐험대</h1>')
else if(process.argv.includes('--hallyeo'))html=html.replace('<script>window.files=','<script>window.hallyeo44=true;window.files=')
fs.writeFileSync(process.argv[3]&&!process.argv[3].startsWith('--')?process.argv[3]:process.argv.includes('--class')?'classroom.html':'offline.html',html)
}

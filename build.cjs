const es=require('esbuild'),fs=require('fs'),path=require('path')
let read=f=>fs.readFileSync(f,'utf8')
let code=es.buildSync({entryPoints:['src/game.js'],format:'iife',bundle:true,minify:true,write:false,target:'es2020',legalComments:'inline'}).outputFiles[0].text
fs.writeFileSync('game.js',code)
if(process.argv.includes('--offline')){
let files={}
for(let f of fs.readdirSync('assets').filter(x=>x.endsWith('.webp')))files[f.split('.')[0]]='data:image/webp;base64,'+fs.readFileSync('assets/'+f).toString('base64')
let css=read('style.css').replace('./assets/title.woff2','data:font/woff2;base64,'+fs.readFileSync('assets/title.woff2').toString('base64'))
let html=read('index.html').replace('<link rel="stylesheet" href="./style.css">',()=>'<style>'+css+'</style>').replace('<script src="./game.js"></script>',()=>'<script>window.files='+JSON.stringify(files)+';\n/*\n'+read('assets/black-OFL.txt')+'\n'+read('assets/three-license.txt')+'\n*/\n'+code.replace(/<\/script>/gi,'<\\/script>')+'</script>')
fs.writeFileSync(process.argv[3]||'offline.html',html)
}

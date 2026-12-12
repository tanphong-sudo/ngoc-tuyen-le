import {build,transform} from 'esbuild'
import {mkdir,cp,readFile,writeFile,copyFile} from 'node:fs/promises'
import subset from 'subset-font'

const read = name => readFile(name,'utf8')
const data = async(name,type) => 'data:'+type+';base64,'+(await readFile(name)).toString('base64')
const base = process.env.SITE_URL ? new URL(process.env.SITE_URL) : null
if(base && (base.protocol!=='https:'||base.search||base.hash||base.username||base.password||!base.pathname.endsWith('/')))
  throw Error('SITE_URL must be an https site root with a trailing slash')
const pdf='Le-Ngoc-Tuyen-CV.pdf'
const options={bundle:true,write:false,legalComments:'none'}
await mkdir('dist',{recursive:true})
await cp('static','dist',{recursive:true})
await writeFile('dist/.nojekyll','')
const [server,client] = await Promise.all([
  build({...options,entryPoints:['src/page.tsx'],platform:'node',format:'esm'}),
  build({...options,entryPoints:['src/client.ts'],target:'es2020',minify:true})
])
const {renderPage,ids,renderScene} = await import('data:text/javascript;base64,'+Buffer.from(server.outputFiles[0].contents).toString('base64'))
const scenes=ids.map(id=>'scene-'+id+'.svg')
await Promise.all(ids.map((id,i)=>writeFile('dist/'+scenes[i], renderScene(id))))
const raw = renderPage(base?.href)
const headings=Array.from(raw.matchAll(/<h[1-3][^>]*>(.*?)<\/h[1-3]>/gs),m=>m[1]).join('')
const alpha=' ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789–—−%+.,!?/&’’“”()@·↔↑↓'
const vn='đĐêÊôÔưƯơƠâÂăĂíÍìÌáÁàÀúÚùÙýÝóÓòÒéÉèÈũŨĩĨ'+Array.from({length:90},(_,i)=>String.fromCodePoint(0x1ea0+i)).join('')
let css='', licenses=''
for(const face of ['geist','source-serif-4']){
  const serif=face.startsWith('source')
  const path='node_modules/@fontsource-variable/'+face+'/'
  const glyphs=[...new Set(((serif?headings:raw).replace(/<[^>]*>/g,'')+alpha+(serif?'':vn)).normalize('NFC'))].sort().join('')
  for(const rule of (await read(path+'index.css')).match(/@font-face\s*{[^}]+}/g)){
    if(!/-(latin|vietnamese)-wght/.test(rule))continue
    const file=rule.match(/url\((.*?)\)/)[1]
    const buffer=await subset(await readFile(path+file),glyphs,{targetFormat:'woff2',preserveNameIds:[0,13,14],...(serif?{variationAxes:{wght:510}}:{})})
    css+=rule.replace(file,'data:font/woff2;base64,'+buffer.toString('base64')).replace(/font-weight:[^;]+;/,serif?'font-weight:510;':'font-weight:100 900;')
  }
  licenses+=await read(path+'LICENSE')+'\n'
  await copyFile(path+'LICENSE','dist/'+face+'-license.txt')
}
const style=await transform(css+await read('src/style.css')+await read('src/demos.css')+await read('src/scenes.css')+await read('src/theme.css'),{loader:'css',minify:true,target:['safari15','chrome95','firefox110']})
const themeStyles=style.code.replaceAll('portrait-cut.svg',await data('src/portrait-cut.svg','image/svg+xml'))
let html=raw.replace('/*styles*/',()=>themeStyles).replace('/*client*/',()=>client.outputFiles[0].text)
// The standalone file keeps a full-resolution WebP. Serve responsive AVIF
// on the web, with the same WebP as a fallback.
const web=html.replace(/<img class="photo"[^>]+>/,img=>
 '<picture><source type="image/avif" srcset="tuyen-small.avif 440w, tuyen.avif 787w" sizes="(max-width:740px) 158px, (max-width:1100px) 260px, 316px">'+img+'</picture>')
await writeFile('dist/index.html',web)
for(const file of scenes) {
  html=html.replace('src="'+file+'"','src="'+await data('dist/'+file,'image/svg+xml')+'"')
}
for(const file of ['tuyen.webp',pdf,'mark.svg']){
  const mime=file===pdf?'application/pdf':file.endsWith('svg')?'image/svg+xml':'image/webp'
  const attr=file.endsWith('webp')?'src':'href'
  html=html.replaceAll(attr+'="'+file+'"',attr+'="'+await data('static/'+file,mime)+'"')
}
await writeFile('Portfolio.html',html+'\n<!--\n'+licenses+'-->')
console.log('Built dist/index.html and Portfolio.html')

import {defineConfig} from 'vite';
import {mkdirSync,copyFileSync,readdirSync} from 'node:fs';
import {resolve} from 'node:path';
// Only copy known public media; never serve the repository or follow symlinks.
const reserved = new Set(['c09865c767b1ed.jpg','e9e24d8737ac7d.jpg','107b2c6702d6b3.jpg']);
function copyMedia(){
 for(const [from,to] of [['../assets/live','live'],['../encore-src/media','media']]){
 const dest=resolve('.preview-public/assets',to);mkdirSync(dest,{recursive:true});
 for(const f of readdirSync(from,{withFileTypes:true})){
 if(!reserved.has(f.name) && f.isFile()&&/^(?:[a-f0-9]{14}|\d{2}(?:-sm)?)\.(?:webp|jpg|png|woff2|mp3)$/.test(f.name))copyFileSync(resolve(from,f.name),resolve(dest,f.name));
 }
 }
}
copyMedia();
export default defineConfig({publicDir:'.preview-public',build:{sourcemap:false,assetsInlineLimit:0}});
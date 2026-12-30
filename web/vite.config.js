import {defineConfig} from 'vite';
import {mkdirSync,copyFileSync,readdirSync} from 'node:fs';
import {resolve} from 'node:path';
// Only copy known public media; never serve the repository or follow symlinks.
function copyMedia(){
 for(const [from,to] of [['../assets/live','live'],['../encore-src/media','media']]){
 const dest=resolve('.public/assets',to);mkdirSync(dest,{recursive:true});
 for(const f of readdirSync(from,{withFileTypes:true})){
 if(f.isFile()&&/^(?:[a-f0-9]{14}|\d{2}(?:-sm)?)\.(?:webp|jpg|png|woff2|mp3)$/.test(f.name))copyFileSync(resolve(from,f.name),resolve(dest,f.name));
 }
 }
}
copyMedia();
export default defineConfig({publicDir:'.public',build:{sourcemap:false,assetsInlineLimit:0}});
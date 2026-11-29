import { readFile, writeFile } from 'node:fs/promises';
let code=await readFile(new URL('./motion-v1.mjs',import.meta.url),'utf8');
code=code.replace("const videoDir=path.join(dir,'native-video');", "const runDir=path.join(dir,'motion-clean');await mkdir(runDir,{recursive:true});const videoDir=path.join(runDir,'native-video');");
code=code.replace('outputDir:dir,outputPath:name=>path.join(dir,name)','outputDir:runDir,outputPath:name=>path.join(runDir,name)');
code=code.replace("await page.evaluate(()=>document.fonts.ready);", "await page.evaluate(()=>document.fonts.ready);await page.waitForTimeout(250);");
code=code.replace("try{await page.waitForFunction(()=>!!document.querySelector('[data-picker-mode]')?.getAnimations({subtree:true}).some(a=>a.playState==='running'),{timeout:200});running=true;}catch{}", "if(!reduced){try{await page.waitForFunction(()=>!!document.querySelector('[data-picker-mode]')?.getAnimations({subtree:true}).some(a=>a.playState==='running'),null,{timeout:2000});running=true;}catch{}}");
code=code.replace('path.join(dir,`${name}-video-timeline.json`)','path.join(runDir,`${name}-video-timeline.json`)').replace("path.join(dir,'motion-results-v1.json')","path.join(runDir,'motion-results.json')");
await writeFile(new URL('./motion-clean.mjs',import.meta.url),code,{flag:'wx'});
console.log(new Date().toISOString());

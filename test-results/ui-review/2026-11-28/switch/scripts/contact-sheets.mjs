import {chromium} from 'playwright';
import {readdir,writeFile} from 'node:fs/promises';
const base='test-results/ui-review/2026-11-28/switch';
const files=await readdir(base+'/images');
const states=['chromium-keyboard-focus.png','chromium-dark-standard.png','chromium-forced-colors.png','firefox-core-light.png','webkit-core-light.png','chromium-rtl.png','press-handle.png','native-motion-0.png','native-motion-1.png','native-motion-2.png','native-motion-3.png','native-motion-4.png'];
await writeFile(base+'/contact.html','<!doctype html><html><head><title>Switch evidence contact sheet</title></head><body style="margin:0;background:white"></body></html>');
const browser=await chromium.launch({headless:true});const page=await browser.newPage({viewport:{width:1500,height:1600}});await page.goto('http://127.0.0.1:6206/'+base+'/contact.html');
async function sheet(name,imgs,native=false){
 await page.evaluate(async({imgs,native})=>{
  document.body.innerHTML='';const canvas=document.createElement('canvas');canvas.width=native?1320:1500;canvas.height=Math.ceil(imgs.length/(native?4:3))*(native?160:380);document.body.append(canvas);const c=canvas.getContext('2d');c.fillStyle='#fff';c.fillRect(0,0,canvas.width,canvas.height);
  for(let i=0;i<imgs.length;i++){const im=new Image();im.src='./images/'+imgs[i];await im.decode();const col=i%(native?4:3),row=Math.floor(i/(native?4:3));const x=col*(native?330:500),y=row*(native?160:380);c.fillStyle='#000';c.font='14px sans-serif';c.fillText(imgs[i],x+5,y+18);if(native){c.drawImage(im,20,260,330,125,x,y+28,330,125);}else{const scale=Math.min(490/im.width,345/im.height);c.drawImage(im,x,y+28,im.width*scale,im.height*scale);}}
 },{imgs,native});
 await page.locator('canvas').screenshot({path:base+'/images/'+name+'.png'});
}
await sheet('states-contact-sheet',states);
await sheet('native-video-contact-sheet',files.filter(f=>/^video-native-0\d{3}\.png$/.test(f)).sort(),true);
await sheet('integration-contact-sheet',['chromium-fieldset-pointer-mutated.png','chromium-fieldset-reenabled.png','firefox-fieldset-pointer-mutated.png','webkit-fieldset-pointer-mutated.png','chromium-nested-overlay.png','chromium-nested-overlay-resize.png','production-js-disabled.png','production-streamed-switch.png','touch-mobile.png']);
await browser.close();

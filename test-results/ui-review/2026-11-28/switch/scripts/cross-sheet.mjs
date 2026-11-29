import {chromium} from 'playwright';
import {readdir} from 'node:fs/promises';
const base='test-results/ui-review/2026-11-28/switch';const files=(await readdir(base+'/images')).filter(f=>/^(firefox|webkit)-native-\d{4}\.png$/.test(f)).sort();
const browser=await chromium.launch({headless:true});const page=await browser.newPage({viewport:{width:1320,height:1600}});await page.goto('http://127.0.0.1:6206/'+base+'/contact.html');
await page.evaluate(async(files)=>{const canvas=document.createElement('canvas');canvas.width=1320;canvas.height=Math.ceil(files.length/4)*160;document.body.append(canvas);const c=canvas.getContext('2d');c.fillStyle='white';c.fillRect(0,0,canvas.width,canvas.height);for(let i=0;i<files.length;i++){const im=new Image();im.src='./images/'+files[i];await im.decode();const x=i%4*330,y=Math.floor(i/4)*160;c.fillStyle='black';c.font='14px sans-serif';c.fillText(files[i],x+5,y+18);c.drawImage(im,20,260,330,125,x,y+28,330,125);}},files);
await page.locator('canvas').screenshot({path:base+'/images/cross-native-contact-sheet.png'});await browser.close();

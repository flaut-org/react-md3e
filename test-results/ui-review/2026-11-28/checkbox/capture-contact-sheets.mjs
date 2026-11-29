import { chromium } from '@playwright/test';
import { resolve } from 'node:path';
const b=await chromium.launch({headless:true});const p=await b.newPage({viewport:{width:1470,height:1000}});for(const name of ['chromium-normal','chromium-reduced','firefox-normal','firefox-reduced','webkit-normal','webkit-reduced']){await p.goto('http://127.0.0.1:6206/test-results/ui-review/2026-11-28/checkbox/native-'+name+'.html');await p.locator('img').last().waitFor();await p.screenshot({path:resolve('test-results/ui-review/2026-11-28/checkbox/native-'+name+'.png'),fullPage:true});}await b.close();

import React from 'react';
import {createRoot} from 'react-dom/client';
import {Typography} from '@flaut-travel/react-md3e/typography';
import '@fontsource/roboto/400.css';
const cases=[
  {lang:'th',label:'Thai',lines:['เที่ยวบินวันนี้ ผู้โดยสารกำลังเดินทาง','น้ำขึ้นให้รีบตัก ที่นั่งกว้างและสะดวกสบาย','ข้อมูลเที่ยวบิน กรุงเทพฯ และเชียงใหม่']},
  {lang:'hi',label:'Hindi / Devanagari',lines:['यात्रियों के लिए दुनिया की खूबसूरत जगहें','कृपया अपनी यात्रा की जानकारी ध्यान से पढ़ें','नई दिल्ली से मुंबई के लिए उड़ानें उपलब्ध हैं']},
];
const shared={fontFamily:'Roboto, system-ui, sans-serif',fontSize:'1rem',fontWeight:400,letterSpacing:'0.03125rem',margin:0};
createRoot(document.getElementById('root')!).render(<main data-harness-version="typography-language-v1">
  <style>{'html{font-size:16px}body{margin:24px;font-family:Roboto,system-ui,sans-serif;color:#161616;background:#fff}h1{font-size:24px}h2{font-size:18px;margin-top:30px}.row{display:grid;grid-template-columns:repeat(3,1fr);gap:20px}.box{padding:12px;border:1px solid #777;overflow:visible;height:auto}.caption{font:14px/20px monospace;display:block;margin-bottom:8px}'}</style>
  <h1>Default Typography and equivalent native text</h1>
  {cases.map(({lang,label,lines})=><section key={lang}>
    <h2>{label}: fixed bodyLarge, native fixed metrics, native natural line height</h2>
    <div className="row">
      <div><span className="caption">Typography bodyLarge 16/24</span><div className="box"><Typography component="p" lang={lang} id={`${lang}-type`}>{lines.map((text,i)=><React.Fragment key={text}>{i>0?<br/>:null}{text}</React.Fragment>)}</Typography></div></div>
      <div><span className="caption">Bare p with explicit 16/24</span><div className="box"><p style={{...shared,lineHeight:'1.5rem'}} lang={lang} id={`${lang}-native-fixed`}>{lines.map((text,i)=><React.Fragment key={text}>{i>0?<br/>:null}{text}</React.Fragment>)}</p></div></div>
      <div><span className="caption">Bare p with native normal</span><div className="box"><p style={{...shared,lineHeight:'normal'}} lang={lang} id={`${lang}-native-normal`}>{lines.map((text,i)=><React.Fragment key={text}>{i>0?<br/>:null}{text}</React.Fragment>)}</p></div></div>
    </div>
  </section>)}
</main>);

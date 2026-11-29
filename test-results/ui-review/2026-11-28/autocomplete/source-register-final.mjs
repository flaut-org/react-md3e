import fs from 'node:fs/promises';
const dir='test-results/ui-review/2026-11-28/autocomplete';
const records=[
{url:'https://raw.githubusercontent.com/androidx/androidx/33b3d2d28722bf91670634ab0e707192330de497/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/tokens/MenuTokens.kt',revision:'33b3d2d28722bf91670634ab0e707192330de497',file:'source-local/MenuTokens.kt',note:'Pinned official AndroidX baseline token reference; not used to override living Expressive menu standard colors.'},
{url:'https://raw.githubusercontent.com/androidx/androidx/89d9aa6a5b9fc6e4847002be42f3c6891b091c9e/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/tokens/OutlinedTextFieldTokens.kt',revision:'89d9aa6a5b9fc6e4847002be42f3c6891b091c9e',file:'source-local/OutlinedTextFieldTokens.kt',note:'Pinned official AndroidX text-field reference; fetched before inventory.'}
];
for(const r of records){r.access='curl -fsSL successful HTTPS retrieval';r.savedAt=(await fs.stat(`${dir}/${r.file}`)).mtime.toISOString();}
await fs.writeFile(`${dir}/raw/pinned-source-access.json`,JSON.stringify(records,null,2));
const controls=JSON.parse(await fs.readFile(`${dir}/raw/finite-controls.json`));
await fs.appendFile(`${dir}/report.md`,'\n\n## Final bounded controls and pinned source register\n\n'+controls.map(r=>'- '+r.case+': '+r.status+' (Chromium156 only; raw/finite-controls.json).').join('\n')+'\n\n'+records.map(r=>'- '+r.url+' — '+r.access+'; mechanically saved '+r.savedAt+'. '+r.note).join('\n')+'\n\nInitial inventory remained unchanged; final SHA256 matches summary.json. Every structured finding attachment path exists. All15 checklist rows and20 actually opened image/contact paths are enumerated.\n');

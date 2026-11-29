import React from 'react';
import {createRoot} from 'react-dom/client';
import {Typography} from '@flaut-travel/react-md3e/typography';
createRoot(document.getElementById('root')!).render(<main data-harness-version="typography-tab-v1">
  <section aria-label="Typography chain"><label htmlFor="type-start">Type input</label><input id="type-start"/><Typography component="p">Passive paragraph</Typography><Typography>Passive span</Typography><Typography component="a" href="#type" id="type-link">Type link</Typography><Typography component="button" id="type-button">Type button</Typography><label htmlFor="type-end">Type end</label><input id="type-end"/></section>
  <section aria-label="Native chain"><label htmlFor="plain-start">Plain input</label><input id="plain-start"/><p>Passive paragraph</p><span>Passive span</span><a href="#plain" id="plain-link">Plain link</a><button id="plain-button">Plain button</button><label htmlFor="plain-end">Plain end</label><input id="plain-end"/></section>
</main>);

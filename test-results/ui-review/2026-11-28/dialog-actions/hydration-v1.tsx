import React from 'react';
import { hydrateRoot } from 'react-dom/client';
import { DialogActions } from '@flaut-travel/react-md3e/dialog';
window.qaRecoverableErrors = [];
hydrateRoot(document.getElementById('root'), <DialogActions id="ssr-actions" stacked data-probe="ssr"><button id="ssr-cancel" type="button">Cancel</button><button id="ssr-confirm" type="button">Save</button></DialogActions>, { onRecoverableError(error) { window.qaRecoverableErrors.push(String(error)); } });
requestAnimationFrame(() => { document.body.dataset.hydrated = 'yes'; });

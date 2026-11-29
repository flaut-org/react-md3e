import React from 'react';
import { createRoot } from 'react-dom/client';
import { Chip, ThemeProvider } from '@flaut-travel/react-md3e';
import '@fontsource/roboto/500.css';
import themes from './themes.json';
const scheme = new URLSearchParams(location.search).get('scheme') || 'expressive';
createRoot(document.getElementById('root')!).render(<ThemeProvider theme={themes[scheme]} colorScheme="light" data-harness-version="chip-motion-v1"><main style={{ padding: 48, fontFamily: 'Roboto', minHeight: 400 }}><h1>Chip native motion control</h1><div id="motion-parent" style={{ display: 'flex', gap: 48, alignItems: 'center', padding: 24 }}><Chip id="filter" kind="filter" label="Filter flight" shape="expressive" /><Chip id="compound" kind="input" label="Long recipient" avatar="AM" onClick={() => {}} onDelete={() => {}} /></div></main></ThemeProvider>);

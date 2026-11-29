import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { App } from './App';
import { GfxProvider } from './lib/GfxContext';
import './styles.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode><BrowserRouter><GfxProvider><App /></GfxProvider></BrowserRouter></StrictMode>,
);

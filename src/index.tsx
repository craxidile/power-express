import React from 'react';
import ReactDOM from 'react-dom/client';

import './index.css';
import 'react-photo-view/dist/react-photo-view.css';

import App from './App';
import reportWebVitals from './reportWebVitals';
import { captureAttribution } from './utils/attribution';
import { installApiSnapshot } from './utils/api-snapshot';
import { installTextFixes } from './utils/text-fixes';

// Old shared links look like /#/th/project/23 - move them to /th/project/23.
if (window.location.hash.startsWith('#/')) {
  window.history.replaceState(null, '', window.location.hash.slice(1));
}

captureAttribution();
installApiSnapshot();
installTextFixes();

window.__PE_PRE__ = document.getElementById('root')?.innerHTML;
window.__PE_PRE_PATH__ = window.location.pathname;

const root = ReactDOM.createRoot(
  document.getElementById('root') as HTMLElement
);
let started = false;
const start = () => {
  if (started) return;
  started = true;
  root.render(
    <React.StrictMode>
      <App />
    </React.StrictMode>
  );
};

// The HTML already shows this page. Let the browser put it on screen before React replaces it:
// swapping it out in the same frame delays the first view (and the measured LCP) for nothing.
if (window.__PE_PRE__ && document.visibilityState === 'visible') {
  window.setTimeout(start, 300);
  try {
    new PerformanceObserver((_, observer) => {
      observer.disconnect();
      start();
    }).observe({ type: 'largest-contentful-paint', buffered: true });
  } catch {
    start();
  }
} else {
  start();
}

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();

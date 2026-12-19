import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import './styles.css';

// Mensaje escondido para quien abra la consola
// (el easter egg de DevTools del que habla el README)
const styleBig = 'font: 700 22px/1.2 system-ui, sans-serif; color:#f2eae1;';
const styleSub = 'font: 400 13px/1.6 ui-monospace, monospace; color:#ff5d4d;';
console.log('%cPatch Notes de Nosotros · v0.3.0', styleBig);
console.log(
  '%cSi estás leyendo esto, es oficial: te quiero.\nP.D. El PIN <3 sigue latiendo por ti (y el SERIAL dice OK).\n— Alexander & Jennyfer',
  styleSub,
);

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);

import { createRoot } from 'react-dom/client';
import App from './App';
import './styles.css';

// Big monitors: scale the top bar, bet panels and HUD up so the game looks the
// same on a 1440p or 4K screen as it does on a 1080p laptop. The canvas sizes
// itself, so it is not zoomed.
const fitUi = () => {
  const w = window.innerWidth, h = window.innerHeight;
  const z = w <= 900 ? 1 : Math.min(2.2, Math.max(1, Math.min(w / 1600, h / 860)));
  document.documentElement.style.setProperty('--z', z.toFixed(3));
};
fitUi();
window.addEventListener('resize', fitUi);

createRoot(document.getElementById('root')).render(<App />);

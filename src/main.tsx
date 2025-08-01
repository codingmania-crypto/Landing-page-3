import { createRoot } from 'react-dom/client'
import App from './App';

import './index.css'

// ✅ Apply `dark` class directly to <html> tag
document.documentElement.classList.add('dark');

createRoot(document.getElementById("root")!).render(<App />);

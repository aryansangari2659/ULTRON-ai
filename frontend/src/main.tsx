import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import ".styles/theme.css";
import "./styles/globals.css";
import "./styles/theme.css";
import "./styles/layout.css";
import "./styles/navbar.css";
import "./styles/sidebar.css";
import "./styles/chat.css";
import "./styles/input.css";
import "./styles/animation.css";
import "./styles/responsive.css";
createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)

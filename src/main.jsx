import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { RouterProvider } from 'react-router-dom'
import "./assets/css/index.css";
import "./assets/css/skeleton.css";
import "./assets/css/footer.css";
import { router } from './routes'
import emailjs from '@emailjs/browser';

// Inicializar EmailJS con tu Public Key
emailjs.init({
  publicKey: 'almnR89LoVi2e_3QC',
  blockList: {
    list: [], // Lista vacía significa que no hay bloqueos
  },
});

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)

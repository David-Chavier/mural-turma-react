import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'   // importa o CSS com as diretivas do Tailwind
import App from './App'

// createRoot: encontra a div#root no index.html e entrega o controle pro React
// StrictMode: modo de desenvolvimento que detecta problemas comuns no código
//             (em produção ele não muda o comportamento visível)
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>
)

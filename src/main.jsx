import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
// import Titulo from './componentes/titulo.jsx'
// import Cartao from './componentes/Cartao.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
    {/* <Titulo />
    <Cartao /> */}
  </StrictMode>,
)

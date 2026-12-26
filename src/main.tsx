import { hydrateRoot, createRoot } from 'react-dom/client'
import App from './App'
import './styles/globals.css'
const root = document.getElementById('root')!
if (root.firstElementChild) hydrateRoot(root, <App />)
else createRoot(root).render(<App />)

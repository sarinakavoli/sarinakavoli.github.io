import { createRoot } from 'react-dom/client'
import '../styles/site.css'
import Home from '../pages/Home'

document.body.className = 'home'
createRoot(document.getElementById('root')!).render(<Home />)

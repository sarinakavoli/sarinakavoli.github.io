import { createRoot } from 'react-dom/client'
import '../styles/site.css'
import Skills from '../pages/Skills'

document.body.className = 'page'
createRoot(document.getElementById('root')!).render(<Skills />)

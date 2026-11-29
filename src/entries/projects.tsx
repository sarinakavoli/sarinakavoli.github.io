import { createRoot } from 'react-dom/client'
import '../styles/site.css'
import Projects from '../pages/Projects'

document.body.className = 'page'
createRoot(document.getElementById('root')!).render(<Projects />)

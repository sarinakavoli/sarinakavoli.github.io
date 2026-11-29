import { createRoot } from 'react-dom/client'
import '../styles/site.css'
import Project from '../pages/Project'

document.body.className = 'page'
createRoot(document.getElementById('root')!).render(<Project />)

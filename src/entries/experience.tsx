import { createRoot } from 'react-dom/client'
import '../styles/site.css'
import Experience from '../pages/Experience'

document.body.className = 'page'
createRoot(document.getElementById('root')!).render(<Experience />)

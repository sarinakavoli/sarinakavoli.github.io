import type { ReactNode } from 'react'
import ThemeToggle from './ThemeToggle'
import PageLinks, { type PageName } from './PageLinks'
import BinaryBackground from './BinaryBackground'
import Footer from './Footer'

type Props = {
  current: PageName
  currentIsParent?: boolean
  title: ReactNode
  intro: ReactNode
  mainClassName?: string
  children: ReactNode
}

// Shared inner-page layout: binary layer, theme button, header with the page links, content, footer.
export default function PageShell({ current, currentIsParent, title, intro, mainClassName, children }: Props) {
  return (
    <>
      <BinaryBackground fixed />
      <ThemeToggle />
      <main className={mainClassName}>
        <div className="page-head">
          <PageLinks current={current} showHome currentIsParent={currentIsParent} />
          {title}
          {intro}
        </div>
        {children}
      </main>
      <Footer />
    </>
  )
}

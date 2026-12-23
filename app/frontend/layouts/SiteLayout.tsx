import type { ReactNode } from 'react'
import { Link } from '@inertiajs/react'
import { HugeiconsIcon } from '@hugeicons/react'
import { Mail01Icon } from '@hugeicons/core-free-icons'
import SiteNav from '@/components/SiteNav'
import TornPaper from '@/components/TornPaper'

export default function SiteLayout({ children }: { children: ReactNode }) {
  return (
    // The "desk": fills the screen exactly and never scrolls itself
    <div className="flex h-dvh flex-col overflow-hidden px-3 py-4 sm:px-6 sm:py-8 md:px-10 md:py-12">
      <a
        href="#main"
        className="sr-only rounded-full bg-ink px-4 py-2 text-paper focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-10"
      >
        Skip to content
      </a>

      {/* The "page": a fixed sheet on the desk; only the middle scrolls */}
      <div className="book-page mx-auto flex min-h-0 w-full max-w-5xl flex-1 flex-col">
        <TornPaper />

        {/* The nav stays pinned at the top of the page */}
        <header className="shrink-0 px-5 sm:px-10 md:px-14">
          <SiteNav />
        </header>

        {/*
          The scrolling area. `scroll-region` tells Inertia this element scrolls
          (not the window), so it resets it to the top when you change pages and
          restores it when you go back.
        */}
        <div scroll-region="" className="page-scroll min-h-0 flex-1 overflow-y-auto">
          <main
            id="main"
            // focusable so the skip link lands here and arrow keys scroll it
            tabIndex={-1}
            className="px-5 py-12 outline-none sm:px-10 md:px-14 md:py-20"
          >
            {children}
          </main>

        </div>

        {/* The footer stays pinned at the bottom of the page */}
        <footer className="shrink-0 px-5 pb-6 sm:px-10 md:px-14 md:pb-8">
          <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-t border-rule pt-5 font-mono text-xs text-muted md:pt-6">
            <p>© {new Date().getFullYear()} Zillah · built with Rails &amp; React</p>
            <Link href="/letter-to-future-me" className="inline-flex items-center gap-1.5 transition-colors hover:text-plum">
              <HugeiconsIcon icon={Mail01Icon} size={14} strokeWidth={1.75} aria-hidden="true" />
              a letter to future me
            </Link>
          </div>
        </footer>
      </div>
    </div>
  )
}

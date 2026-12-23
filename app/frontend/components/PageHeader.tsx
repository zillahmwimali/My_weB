import type { ReactNode } from 'react'

type PageHeaderProps = {
  /** Short mono label shown in the margin, e.g. "journal" */
  marker: string
  title: string
  children?: ReactNode
}

// The "notebook in the margins" pattern: on wide screens the marker sits in a
// left margin column like an annotation; on mobile it stacks above the title.
export default function PageHeader({ marker, title, children }: PageHeaderProps) {
  return (
    <header className="grid gap-3 md:grid-cols-[9rem_1fr] md:gap-8">
      <p className="font-mono text-xs tracking-wide text-muted uppercase md:pt-4">{marker}</p>
      <div className="max-w-2xl">
        <h1 className="text-4xl font-black tracking-tight text-balance md:text-6xl">{title}</h1>
        {children && <div className="mt-5 text-lg leading-relaxed text-ink/80">{children}</div>}
      </div>
    </header>
  )
}

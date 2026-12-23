import type { ReactNode } from 'react'
import { HugeiconsIcon, type IconSvgElement } from '@hugeicons/react'

type EmptyStateProps = {
  icon: IconSvgElement
  title: string
  children?: ReactNode
}

export default function EmptyState({ icon, title, children }: EmptyStateProps) {
  return (
    <div className="mt-14 md:ml-[11rem]">
      <div className="max-w-md rounded-2xl border border-dashed border-rule p-8">
        <HugeiconsIcon icon={icon} size={28} strokeWidth={1.5} className="text-plum" aria-hidden="true" />
        <p className="mt-4 font-bold">{title}</p>
        {children && <p className="mt-1 text-muted">{children}</p>}
      </div>
    </div>
  )
}

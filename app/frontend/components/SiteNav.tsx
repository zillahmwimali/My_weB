import { Link, usePage } from '@inertiajs/react'
import { HugeiconsIcon } from '@hugeicons/react'
import { Book02Icon } from '@hugeicons/core-free-icons'

type NavItem = { label: string; href: string }

const sections: NavItem[] = [
  { label: 'Ni Mi Nakushow', href: '/ni-mi-nakushow' },
  { label: 'Musings', href: '/musings' },
  { label: 'Music', href: '/music' },
]

// A section is active on its own URL and on anything beneath it,
// e.g. /musings and /musings/on-rain.
function isActive(currentPath: string, href: string): boolean {
  if (href === '/') return currentPath === '/'
  return currentPath === href || currentPath.startsWith(`${href}/`)
}

export default function SiteNav() {
  // usePage().url is the URL Inertia is currently showing, e.g. "/musings?page=2"
  const currentPath = usePage().url.split('?')[0]
  const readsActive = isActive(currentPath, '/reads')

  return (
    <nav
      aria-label="Main"
      // One set of links, rearranged by the grid:
      // mobile:  [Z ......... See my reads]
      //          [Ni Mi Nakushow · Musings · Music]  (scrolls sideways if needed)
      // desktop: [Z   Ni Mi Nakushow  Musings  Music   See my reads]
      className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-y-3 border-b border-rule pt-5 md:grid-cols-[auto_minmax(0,1fr)_auto] md:gap-x-8 md:py-6"
    >
      <Link
        href="/"
        aria-current={isActive(currentPath, '/') ? 'page' : undefined}
        // "Z" alone is unclear to screen readers, so give the link a fuller name
        aria-label="Z, home"
        className="justify-self-start text-2xl font-black tracking-tight transition-colors hover:text-plum"
      >
        Z
      </Link>

      <ul className="col-span-2 row-start-2 min-w-0 -mx-5 flex gap-7 overflow-x-auto px-5 pb-4 [scrollbar-width:none] md:col-span-1 md:col-start-2 md:row-start-1 md:mx-0 md:justify-center md:gap-10 md:overflow-visible md:px-0 md:pb-0">
        {sections.map((item) => {
          const active = isActive(currentPath, item.href)
          return (
            <li key={item.href} className="shrink-0">
              <Link
                href={item.href}
                aria-current={active ? 'page' : undefined}
                className={[
                  'relative block py-1 text-[0.95rem] whitespace-nowrap transition-colors md:text-base',
                  // the active page gets a small plum dot under its label
                  "after:absolute after:-bottom-1.5 after:left-1/2 after:size-1 after:-translate-x-1/2 after:rounded-full after:bg-plum after:transition-opacity after:content-['']",
                  active
                    ? 'text-ink after:opacity-100'
                    : 'text-ink/75 after:opacity-0 hover:text-plum',
                ].join(' ')}
              >
                {item.label}
              </Link>
            </li>
          )
        })}
      </ul>

      <Link
        href="/reads"
        aria-current={readsActive ? 'page' : undefined}
        className={[
          'col-start-2 row-start-1 inline-flex items-center gap-2 justify-self-end rounded-full px-4 py-2 text-sm font-medium text-paper transition-colors md:col-start-3 md:px-5 md:py-2.5 md:text-base',
          readsActive
            ? 'bg-plum-deep ring-2 ring-plum/25 ring-offset-2 ring-offset-paper'
            : 'bg-plum hover:bg-plum-deep',
        ].join(' ')}
      >
        <HugeiconsIcon icon={Book02Icon} size={18} strokeWidth={1.75} aria-hidden="true" />
        See my reads
      </Link>
    </nav>
  )
}

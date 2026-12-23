import { createInertiaApp } from '@inertiajs/react'
import SiteLayout from '@/layouts/SiteLayout'

void createInertiaApp({
  // Rails renders e.g. "books/index" → app/frontend/pages/books/index.tsx
  pages: '../pages',

  // A persistent layout: React keeps SiteLayout (and the nav) mounted across
  // visits and only swaps the page inside it.
  layout: () => SiteLayout,

  serverHead: true,

  title: (title) => (title ? `${title} · Zillah` : 'Zillah'),

  strictMode: true,

  progress: { color: '#6e2f4f', delay: 250 },

  defaults: {
    form: {
      forceIndicesArrayFormatInFormData: false,
      withAllErrors: true,
    },
    visitOptions: () => {
      return { queryStringArrayFormat: 'brackets' }
    },
  },
}).catch((error) => {
  // This entrypoint should only run on Inertia pages (those with #app).
  if (document.getElementById('app')) {
    throw error
  } else {
    console.error(
      'Missing root element.\n\n' +
        'This usually means inertia.tsx was loaded on a non-Inertia page.',
    )
  }
})

import { createInertiaApp } from '@inertiajs/react'
import SiteLayout from '@/layouts/SiteLayout'

void createInertiaApp({
  pages: '../pages',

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
  if (document.getElementById('app')) {
    throw error
  } else {
    console.error(
      'Missing root element.\n\n' +
        'This usually means inertia.tsx was loaded on a non-Inertia page.',
    )
  }
})

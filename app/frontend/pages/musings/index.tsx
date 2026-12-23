import { Head } from '@inertiajs/react'
import { QuillWrite01Icon } from '@hugeicons/core-free-icons'
import PageHeader from '@/components/PageHeader'
import EmptyState from '@/components/EmptyState'

export default function Musings() {
  return (
    <>
      <Head title="Musings">
        <meta
          head-key="description"
          name="description"
          content="Short thoughts, observations and reflections from Zillah."
        />
      </Head>

      <PageHeader marker="journal" title="Musings">
        Small thoughts, written down before they get away.
      </PageHeader>

      <EmptyState icon={QuillWrite01Icon} title="Nothing written here yet.">
        The journal is open. Come back soon.
      </EmptyState>
    </>
  )
}

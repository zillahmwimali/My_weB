import { Head } from '@inertiajs/react'
import { MusicNote01Icon } from '@hugeicons/core-free-icons'
import PageHeader from '@/components/PageHeader'
import EmptyState from '@/components/EmptyState'

export default function Music() {
  return (
    <>
      <Head title="Music">
        <meta
          head-key="description"
          name="description"
          content="A small corner for recordings, compositions and music Zillah loves."
        />
      </Head>

      <PageHeader marker="liner notes" title="Music">
        A small corner for recordings, compositions and the songs I keep coming back to.
      </PageHeader>

      <EmptyState icon={MusicNote01Icon} title="No tracks yet.">
        Recordings will land here when they&rsquo;re ready.
      </EmptyState>
    </>
  )
}

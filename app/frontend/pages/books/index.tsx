import { Head } from '@inertiajs/react'
import { Bookshelf01Icon } from '@hugeicons/core-free-icons'
import PageHeader from '@/components/PageHeader'
import EmptyState from '@/components/EmptyState'

export default function Reads() {
  return (
    <>
      <Head title="My reads">
        <meta
          head-key="description"
          name="description"
          content="Books Zillah has read, is reading and wants to read, with a few thoughts on each."
        />
      </Head>

      <PageHeader marker="shelf" title="My reads">
        Books I&rsquo;ve read, am reading and want to read, with a few thoughts on each.
      </PageHeader>

      <EmptyState icon={Bookshelf01Icon} title="The shelf is being built.">
        Books arrive in the next milestone.
      </EmptyState>
    </>
  )
}

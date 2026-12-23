import { Head } from '@inertiajs/react'
import { Notebook01Icon } from '@hugeicons/core-free-icons'
import PageHeader from '@/components/PageHeader'
import EmptyState from '@/components/EmptyState'

export default function NiMiNakushow() {
  return (
    <>
      <Head title="Ni Mi Nakushow">
        <meta
          head-key="description"
          name="description"
          content="An engineering notebook: lessons on Rails, system design and data, and on the systems that move money in Africa."
        />
      </Head>

      <PageHeader marker="notebook" title="Ni Mi Nakushow">
        An engineering notebook: what I&rsquo;m learning about building software, and about the
        systems that move money in Africa.
      </PageHeader>

      <EmptyState icon={Notebook01Icon} title="The first entries are on their way.">
        Notes on Rails, system design and fintech will appear here.
      </EmptyState>
    </>
  )
}

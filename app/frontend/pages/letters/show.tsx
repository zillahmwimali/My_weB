import { Head } from '@inertiajs/react'
import { Mail01Icon } from '@hugeicons/core-free-icons'
import PageHeader from '@/components/PageHeader'
import EmptyState from '@/components/EmptyState'
import Envelope from '@/components/Envelope'
import { formatDate } from '@/lib/dates'
import type { Letter } from '@/types/letter'

type Props = { letter: Letter | null }

function daysLabel(days: number) {
  if (days === 1) return 'Opens tomorrow.'
  return `${days} days to go.`
}

export default function LetterToFutureMe({ letter }: Props) {
  return (
    <>
      <Head title="A letter to future me">
        <meta
          head-key="description"
          name="description"
          content="A sealed letter from Z to her future self, with an opening date."
        />
      </Head>

      <PageHeader marker="sealed" title="A letter to future me">
        One note, written now and sealed. Neither of us gets to read it until the day it opens.
      </PageHeader>

      {!letter && (
        <EmptyState icon={Mail01Icon} title="No letter sealed yet.">
          The envelope is still on the desk.
        </EmptyState>
      )}

      {letter?.sealed && (
        <section className="mt-14 md:ml-[11rem]" aria-label="The sealed letter">
          <Envelope />
          <p className="mt-6 font-mono text-xs text-muted">
            sealed {formatDate(letter.sealed_on)} · opens {formatDate(letter.opens_on)}
          </p>
          <p className="mt-2 text-2xl font-bold">{daysLabel(letter.days_until_open)}</p>
        </section>
      )}

      {letter && !letter.sealed && (
        <article className="mt-14 max-w-2xl md:ml-[11rem]">
          <p className="font-mono text-xs text-muted">
            written {formatDate(letter.sealed_on)} · opened {formatDate(letter.opens_on)}
          </p>
          <div className="mt-6 text-lg leading-relaxed whitespace-pre-line text-ink/85 md:text-xl md:leading-relaxed">
            {letter.body}
          </div>
        </article>
      )}
    </>
  )
}

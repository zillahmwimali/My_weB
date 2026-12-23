import { Head, useForm, usePage } from '@inertiajs/react'
import type { FormEvent, ReactNode } from 'react'
import PageHeader from '@/components/PageHeader'
import RatingDots from '@/components/RatingDots'
import type { Hobby } from '@/types/hobby'
import { formatDate } from '@/lib/dates'

type Props = {
  reviewed: Hobby[]
  trying: Hobby[]
  queued: Hobby[]
}

// A section with its label in the left margin, like the page headers
function Section({ label, children }: { label: string; children: ReactNode }) {
  return (
    <section className="mt-16 grid gap-4 md:grid-cols-[9rem_1fr] md:gap-8">
      <h2 className="font-mono text-xs tracking-wide text-muted uppercase md:pt-1">{label}</h2>
      <div className="max-w-2xl">{children}</div>
    </section>
  )
}

function SuggestedBy({ name }: { name: string | null }) {
  if (!name) return null
  return <span>suggested by {name}</span>
}

export default function FindMeAHobby({ reviewed, trying, queued }: Props) {
  const { flash } = usePage()

  const form = useForm({
    name: '',
    note: '',
    suggested_by: '',
    website: '', // honeypot: hidden from people, tempting to bots
  })

  function submit(event: FormEvent) {
    event.preventDefault()
    // Rails expects the fields nested under "hobby" (params.expect(hobby: [...]))
    form.transform((data) => ({ hobby: data }))
    form.post('/find-me-a-hobby', {
      preserveScroll: true,
      onSuccess: () => form.reset(),
    })
  }

  const inputClass =
    'mt-1.5 block w-full rounded-xl border border-rule bg-paper px-4 py-2.5 text-base placeholder:text-muted/70 transition-colors focus:border-plum focus:outline-none'

  const nothingYet = reviewed.length === 0 && trying.length === 0 && queued.length === 0

  return (
    <>
      <Head title="Find me a hobby">
        <meta
          head-key="description"
          name="description"
          content="Suggest a hobby for Z to try. She tries it and writes an honest review."
        />
      </Head>

      <PageHeader marker="open call" title="Find me a hobby">
        My newest hobby is looking for a hobby I&rsquo;ll love. Suggest one. I&rsquo;ll try it and
        write an honest review here.
      </PageHeader>

      <Section label="suggest one">
        {flash.notice && (
          <p role="status" className="mb-5 rounded-xl bg-plum/10 px-4 py-3 text-plum-deep">
            {flash.notice}
          </p>
        )}
        {flash.alert && (
          <p role="alert" className="mb-5 rounded-xl bg-plum/10 px-4 py-3 text-plum-deep">
            {flash.alert}
          </p>
        )}

        <form onSubmit={submit} className="space-y-5" noValidate>
          <div>
            <label htmlFor="hobby-name" className="font-medium">
              The hobby
            </label>
            <input
              id="hobby-name"
              value={form.data.name}
              onChange={(e) => form.setData('name', e.target.value)}
              maxLength={80}
              required
              placeholder="Pottery, rock climbing, birdwatching…"
              aria-invalid={form.errors.name ? true : undefined}
              aria-describedby={form.errors.name ? 'hobby-name-error' : undefined}
              className={inputClass}
            />
            {form.errors.name && (
              <p id="hobby-name-error" className="mt-1.5 text-sm text-plum">
                The hobby {[form.errors.name].flat()[0]}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="hobby-note" className="font-medium">
              Why I&rsquo;d love it <span className="font-normal text-muted">(optional)</span>
            </label>
            <textarea
              id="hobby-note"
              value={form.data.note}
              onChange={(e) => form.setData('note', e.target.value)}
              maxLength={500}
              rows={3}
              className={`${inputClass} resize-y`}
            />
          </div>

          <div>
            <label htmlFor="hobby-suggested-by" className="font-medium">
              Your name <span className="font-normal text-muted">(optional, shown if I try it)</span>
            </label>
            <input
              id="hobby-suggested-by"
              value={form.data.suggested_by}
              onChange={(e) => form.setData('suggested_by', e.target.value)}
              maxLength={60}
              autoComplete="name"
              className={inputClass}
            />
          </div>

          {/* Honeypot: off-screen and skipped by keyboards and screen readers */}
          <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
            <label htmlFor="hobby-website">Website</label>
            <input
              id="hobby-website"
              tabIndex={-1}
              autoComplete="off"
              value={form.data.website}
              onChange={(e) => form.setData('website', e.target.value)}
            />
          </div>

          <button
            type="submit"
            disabled={form.processing}
            className="rounded-full bg-plum px-5 py-2.5 font-medium text-paper transition-colors hover:bg-plum-deep disabled:opacity-60"
          >
            {form.processing ? 'Sending…' : 'Send it my way'}
          </button>
        </form>
      </Section>

      {nothingYet && (
        <Section label="so far">
          <p className="text-muted">Nothing tried yet. Yours could be the first.</p>
        </Section>
      )}

      {trying.length > 0 && (
        <Section label="trying now">
          <ul className="space-y-4">
            {trying.map((hobby) => (
              <li key={hobby.id}>
                <p className="text-xl font-bold">{hobby.name}</p>
                <p className="mt-1 font-mono text-xs text-muted">
                  <SuggestedBy name={hobby.suggested_by} />
                </p>
              </li>
            ))}
          </ul>
        </Section>
      )}

      {reviewed.length > 0 && (
        <Section label="honest reviews">
          <ul className="space-y-10">
            {reviewed.map((hobby) => (
              <li key={hobby.id}>
                <article>
                  <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
                    <h3 className="text-2xl font-bold">{hobby.name}</h3>
                    {hobby.rating && <RatingDots rating={hobby.rating} />}
                  </div>
                  <p className="mt-1 flex flex-wrap gap-x-3 font-mono text-xs text-muted">
                    {hobby.tried_on && <span>tried {formatDate(hobby.tried_on)}</span>}
                    <SuggestedBy name={hobby.suggested_by} />
                  </p>
                  <p className="mt-3 text-lg leading-relaxed whitespace-pre-line text-ink/85">{hobby.review}</p>
                </article>
              </li>
            ))}
          </ul>
        </Section>
      )}

      {queued.length > 0 && (
        <Section label="up next">
          <ul className="divide-y divide-rule">
            {queued.map((hobby) => (
              <li key={hobby.id} className="flex flex-wrap items-baseline justify-between gap-x-4 py-3">
                <span className="font-medium">{hobby.name}</span>
                <span className="font-mono text-xs text-muted">
                  <SuggestedBy name={hobby.suggested_by} />
                </span>
              </li>
            ))}
          </ul>
        </Section>
      )}
    </>
  )
}

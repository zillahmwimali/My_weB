import { Head } from '@inertiajs/react'

export default function Me() {
  return (
    <>
      <Head title="Me">
        <meta
          head-key="description"
          name="description"
          content="Zillah is a software engineer building with Ruby on Rails, React and TypeScript, curious about fintech in Africa."
        />
      </Head>

      <div className="grid gap-10 md:grid-cols-[9rem_1fr] md:gap-8">
        <p className="font-mono text-xs text-muted md:pt-6">whoami</p>

        <div className="max-w-2xl">
          <h1 className="text-5xl font-black tracking-tight md:text-7xl">
            Hey, I&rsquo;m Z<span className="text-plum">.</span>
          </h1>

          <div className="mt-8 space-y-5 text-lg leading-relaxed text-ink/85 md:text-xl md:leading-relaxed">
            <p>
              I wrote my first complete program about six years ago, one month into school, in
              Kotlin. I thought it was too simple to show anyone. I showed it anyway, and the room
              clapped. I&rsquo;ve been a little braver ever since.
            </p>
            <p>
              For half of school I was sure I&rsquo;d be a Kotlin mobile developer. My laptop
              disagreed. The emulator took roughly five years to start, and the fan sounded like a
              tractor. So I fell for Python instead. Then work happened, and work wanted
              JavaScript.
            </p>
            <p>
              I solve problems by building software, frontend and backend. I care about how it
              works, why it&rsquo;s built that way, and how easy it is to change.
            </p>
          </div>
        </div>
      </div>
    </>
  )
}

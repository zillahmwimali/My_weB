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
              I build software with Ruby on Rails, React and TypeScript, and I care most about the
              parts you don&rsquo;t see: how the data is shaped, why the architecture is the way it
              is, and keeping software easy to change.
            </p>
            <p>
              Some people think I&rsquo;m a chatterbox. Others think I&rsquo;m too silent.
              They&rsquo;re both right.
            </p>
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
              When I finish something, it&rsquo;s beautiful. If I sense ugliness, I get
              disappointed, think about it far too hard, and learn something. Some things are still
              waiting for their turn. No effort to make something beautiful is ever lost.
            </p>
            <p>
              The book that shifted my mind is <cite>Dear Ijeawele</cite>. I went in half a
              feminist and came out questioning everything we&rsquo;re told to just accept.
            </p>
            <p>
              These days I&rsquo;m working on ____. I just watched Yellowstone. My newest hobby is
              looking for a hobby I&rsquo;ll love. The cat is not a hobby. The cat runs the menu.
            </p>
          </div>
        </div>
      </div>
    </>
  )
}

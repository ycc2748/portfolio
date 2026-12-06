import { useState } from 'react'
import { motion } from 'motion/react'
import Markdown from 'react-markdown'
import about from '../data/about'
import aboutText from '../data/about.md?raw'
import works from '../data/works'
import categories from '../data/categories'
import { asset } from '../utils/asset'

// A fade-up animation configuration that can be reused below
const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, delay },
})

function About() {
  const [avatarOk, setAvatarOk] = useState(true)

  // Stats: number of works, categories, and 3D models
  const stats = [
    { label: 'Works', value: works.length },
    { label: 'Categories', value: categories.filter((c) => works.some((w) => w.category === c.id)).length },
    { label: '3D Models', value: works.filter((w) => w.model).length },
  ]

  return (
    <main className="mx-auto max-w-5xl px-6 pb-24 pt-16 md:pt-24">
      <title>{`About me | ${about.name}`}</title>

      {/* Name and Tagline */}
      <section className="flex flex-col items-start gap-8 md:flex-row md:items-center">
        {avatarOk && (
          <motion.div
            {...fadeUp()}
            className="relative h-32 w-32 shrink-0 md:h-40 md:w-40"
          >
            <div className="absolute -inset-1 rounded-full bg-gradient-to-br from-violet-500 to-cyan-400 opacity-70 blur-md" />
            <img
              src={asset(about.avatar)}
              alt={about.name}
              onError={() => setAvatarOk(false)}
              className="relative h-full w-full rounded-full border-2 border-white/20 object-cover"
            />
          </motion.div>
        )}

        <div>
          <motion.p {...fadeUp(0.1)} className="text-sm uppercase tracking-[0.3em] text-violet-400">
            About me
          </motion.p>
          <motion.h1
            {...fadeUp(0.15)}
            className="mt-3 bg-gradient-to-r from-white via-violet-200 to-cyan-300 bg-clip-text text-5xl font-bold tracking-tight text-transparent md:text-6xl"
          >
            {about.name}
          </motion.h1>
          <motion.p {...fadeUp(0.2)} className="mt-4 text-lg text-neutral-400">
            {about.tagline}
          </motion.p>
        </div>
      </section>

      {/* number */}
      <motion.section {...fadeUp(0.3)} className="mt-14 grid grid-cols-3 gap-4">
        {stats.map((s) => (
          <div key={s.label} className="rounded-2xl border border-white/10 bg-white/5 p-5 text-center">
            <p className="text-3xl font-bold md:text-4xl">{s.value}</p>
            <p className="mt-1 text-sm text-neutral-400">{s.label}</p>
          </div>
        ))}
      </motion.section>

      <div className="mt-16 grid gap-12 md:grid-cols-[1fr_240px]">
        {/* Intro */}
        <motion.article
          {...fadeUp(0.4)}
          className="prose prose-invert prose-lg max-w-none prose-headings:tracking-tight prose-a:text-violet-400"
        >
          <Markdown>{aboutText}</Markdown>
        </motion.article>

        <motion.aside {...fadeUp(0.5)} className="space-y-10">
          {/* tools */}
          <div>
            <h2 className="text-xs uppercase tracking-widest text-neutral-500">Tools</h2>
            <ul className="mt-3 flex flex-wrap gap-2">
              {about.tools.map((tool) => (
                <li key={tool} className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-sm">
                  {tool}
                </li>
              ))}
            </ul>
          </div>

          
        </motion.aside>
      </div>
    </main>
  )
}

export default About

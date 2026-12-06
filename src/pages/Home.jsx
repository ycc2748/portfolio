import { motion } from 'motion/react'
import works from '../data/works'
import categories from '../data/categories'
import WorkCard from '../components/WorkCard'

function Home() {
  // The sections variable is an array of category objects, each containing the category's id, title, description, and an array of works that belong to that category. Categories without any works are filtered out.
  const sections = categories
    .map((cat) => ({ ...cat, works: works.filter((w) => w.category === cat.id) }))
    .filter((cat) => cat.works.length > 0)

  return (
    <main className="mx-auto max-w-6xl px-6 pb-24">
      <title>My 3D Practice Book</title>
      <section className="py-24 md:py-32">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-sm uppercase tracking-[0.3em] text-violet-400"
        >
          Blender Portfolio
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mt-4 bg-gradient-to-r from-white via-violet-200 to-cyan-300 bg-clip-text text-5xl font-bold tracking-tight text-transparent md:text-7xl"
        >
          My 3D Practice Book
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-6 max-w-xl text-lg text-neutral-400"
        >
          This is the record of my growth in Blender, including modeling, materials, lighting, animation, and rendering practice works. These works are all my practice when learning Blender, and I have also incorporated some of my life experiences and travel memories :D
        </motion.p>

        {/* category shortcuts: clicking will scroll to the corresponding section */}
        <motion.nav
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-10 flex flex-wrap gap-3"
        >
          {sections.map((cat) => (
            <button
              key={cat.id}
              onClick={() => document.getElementById(cat.id)?.scrollIntoView({ behavior: 'smooth' })}
              className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm transition hover:border-violet-400/50 hover:bg-violet-500/10"
            >
              {cat.title}
              <span className="ml-2 text-neutral-500">{cat.works.length}</span>
            </button>
          ))}
        </motion.nav>
      </section>

      <div className="space-y-24">
        {sections.map((cat) => (
          <section key={cat.id} id={cat.id} className="scroll-mt-24">
            <div className="mb-8 flex items-end justify-between gap-4 border-b border-white/10 pb-4">
              <div>
                <h2 className="text-3xl font-bold tracking-tight">{cat.title}</h2>
                <p className="mt-1 text-neutral-400">{cat.description}</p>
              </div>
              {/* <span className="text-sm text-neutral-500">{cat.works.length} works</span> */}
            </div>

            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {cat.works.map((work, i) => (
                <WorkCard key={work.id} work={work} index={i} />
              ))}
            </div>
          </section>
        ))}
      </div>
    </main>
  )
}

export default Home
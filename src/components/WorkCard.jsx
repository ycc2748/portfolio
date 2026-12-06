import { Link } from 'react-router'
import { motion } from 'motion/react'
import { asset } from '../utils/asset'

function WorkCard({ work, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
    >
      <Link
        to={`/work/${work.id}`}
        className="group relative block overflow-hidden rounded-2xl border border-white/10 bg-white/5 transition duration-500 hover:border-violet-400/50 hover:shadow-[0_0_40px_-10px] hover:shadow-violet-500/60"
      >
        <div className="aspect-[4/3] overflow-hidden">
          <img
            src={asset(work.cover)}
            alt={work.title}
            loading="lazy"
            className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
          />
        </div>

        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />

        <div className="absolute inset-x-0 bottom-0 p-5">
          <div className="flex items-center gap-2 text-xs text-neutral-400">
            <span>{work.year}</span>
            {work.model && (
              <span className="rounded-full bg-violet-500/20 px-2 py-0.5 text-violet-300">3D</span>
            )}
          </div>
          <h2 className="mt-1 text-xl font-semibold">{work.title}</h2>
          <p className="mt-1 text-sm text-neutral-300 opacity-0 transition duration-500 group-hover:opacity-100">
            {work.summary}
          </p>
        </div>
      </Link>
    </motion.div>
  )
}

export default WorkCard

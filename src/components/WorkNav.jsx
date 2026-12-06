import { Link } from 'react-router'
import orderedWorks from '../data/orderedWorks'
import { asset } from '../utils/asset'

function NavCard({ work, direction }) {
  const isPrev = direction === 'prev'
  return (
    <Link
      to={`/work/${work.id}`}
      className={`group flex items-center gap-4 rounded-2xl border border-white/10 bg-white/5 p-3 transition hover:border-violet-400/50 hover:bg-violet-500/10 ${
        isPrev ? '' : 'flex-row-reverse text-right'
      }`}
    >
      <img
        src={asset(work.cover)}
        alt={work.title}
        className="h-16 w-16 shrink-0 rounded-lg object-cover"
      />
      <div className="min-w-0">
        <p className="text-xs text-neutral-500">{isPrev ? '← Previous' : 'Next →'}</p>
        <p className="truncate font-medium transition group-hover:text-violet-300">{work.title}</p>
      </div>
    </Link>
  )
}

function WorkNav({ currentId }) {
  const index = orderedWorks.findIndex((w) => w.id === currentId)
  const prev = orderedWorks[index - 1] // the first work is undefined
  const next = orderedWorks[index + 1] // the last work is undefined

  if (!prev && !next) return null

  return (
    <nav className="mt-24 grid gap-4 border-t border-white/10 pt-10 sm:grid-cols-2">
      <div>{prev && <NavCard work={prev} direction="prev" />}</div>
      <div>{next && <NavCard work={next} direction="next" />}</div>
    </nav>
  )
}

export default WorkNav
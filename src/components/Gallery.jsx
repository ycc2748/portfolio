import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import { asset } from '../utils/asset'
import { parseVideo } from '../utils/video'
import Video from './Video'

// Preview thumbnail: images, self-hosted videos, and YouTube videos are displayed differently
function Thumb({ src, alt, onError }) {
  const video = parseVideo(src)
  const cls = 'aspect-[4/3] w-full object-cover transition duration-500 group-hover:scale-105'

  if (video?.type === 'youtube') {
    return <img src={`https://img.youtube.com/vi/${video.id}/hqdefault.jpg`} alt={alt} loading="lazy" onError={onError} className={cls} />
  }
  if (video?.type === 'vimeo') {
    return <div className={`${cls} flex items-center justify-center bg-neutral-900 text-sm text-neutral-500`}>Vimeo</div>
  }
  if (video?.type === 'file') {
    // Play preview on mouse hover
    return (
      <video
        src={asset(src)}
        muted
        loop
        playsInline
        preload="metadata"
        onError={onError}
        onMouseEnter={(e) => e.currentTarget.play()}
        onMouseLeave={(e) => e.currentTarget.pause()}
        className={cls}
      />
    )
  }
  return <img src={asset(src)} alt={alt} loading="lazy" onError={onError} className={cls} />
}

function Gallery({ items, title }) {
  const [failed, setFailed] = useState([]) // Set of failed files
  const [current, setCurrent] = useState(null) // State: which item is currently enlarged, null means none is enlarged

  // if a file fails to load, it will not be displayed
  const visible = items.filter((src) => !failed.includes(src))

  const markFailed = (src) => setFailed((list) => [...list, src])
  const close = () => setCurrent(null)
  const prev = () => setCurrent((i) => (i - 1 + visible.length) % visible.length)
  const next = () => setCurrent((i) => (i + 1) % visible.length)

  // Use keyboard when enlarged: Esc to close, left/right arrow to switch
  useEffect(() => {
    if (current === null) return
    const onKey = (e) => {
      if (e.key === 'Escape') close()
      if (e.key === 'ArrowLeft') prev()
      if (e.key === 'ArrowRight') next()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [current, visible.length])

  if (visible.length === 0) return null

  const currentSrc = current !== null ? visible[current] : null

  return (
    <>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {visible.map((src, i) => (
          <button
            key={src}
            onClick={() => setCurrent(i)}
            className="group relative overflow-hidden rounded-xl border border-white/10"
          >
            <Thumb src={src} alt={`${title} ${i + 1}`} onError={() => markFailed(src)} />
            {parseVideo(src) && (
              <span className="pointer-events-none absolute inset-0 flex items-center justify-center">
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-black/60 pl-1 text-lg backdrop-blur-sm transition group-hover:scale-110 group-hover:bg-violet-500/70">
                  ▶
                </span>
              </span>
            )}
          </button>
        ))}
      </div>

      <AnimatePresence>
        {currentSrc && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={close}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 backdrop-blur-sm"
          >
            <motion.div
              key={currentSrc}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              onClick={(e) => e.stopPropagation()}
              className="flex max-h-[90vh] w-full max-w-6xl items-center justify-center"
            >
              {parseVideo(currentSrc) ? (
                <div className="w-full">
                  <Video src={currentSrc} title={title} />
                </div>
              ) : (
                <img src={asset(currentSrc)} alt={title} className="max-h-[90vh] max-w-full rounded-lg" />
              )}
            </motion.div>

            {visible.length > 1 && (
              <>
                <button
                  onClick={(e) => { e.stopPropagation(); prev() }}
                  className="absolute left-4 rounded-full bg-white/10 px-4 py-2 text-2xl hover:bg-white/20"
                >
                  ‹
                </button>
                <button
                  onClick={(e) => { e.stopPropagation(); next() }}
                  className="absolute right-4 rounded-full bg-white/10 px-4 py-2 text-2xl hover:bg-white/20"
                >
                  ›
                </button>
              </>
            )}

            <p className="absolute bottom-4 text-sm text-neutral-400">
              {current + 1} / {visible.length}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

export default Gallery
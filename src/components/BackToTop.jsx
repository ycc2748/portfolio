import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'motion/react'

function BackToTop() {
  const [visible, setVisible] = useState(false)

  // Show the button only when scrolled down more than one screen height
  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > window.innerHeight)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          initial={{ opacity: 0, y: 20, scale: 0.8 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.8 }}
          whileHover={{ y: -4 }}
          whileTap={{ scale: 0.9 }}
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label="Back to top"
          className="fixed bottom-6 right-6 z-40 flex h-12 w-12 items-center justify-center rounded-full border border-white/10 bg-neutral-900/80 text-lg backdrop-blur-md transition-colors hover:border-violet-400/50 hover:bg-violet-500/20 hover:shadow-[0_0_30px_-5px] hover:shadow-violet-500/60"
        >
          ↑
        </motion.button>
      )}
    </AnimatePresence>
  )
}

export default BackToTop

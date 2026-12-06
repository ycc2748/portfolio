import { lazy, Suspense } from 'react'
import { Link, useParams } from 'react-router'
import { motion } from 'motion/react'
import Markdown, { defaultUrlTransform } from 'react-markdown'
import works from '../data/works'
import content from '../data/content'
import { asset } from '../utils/asset'
import { workPath } from '../utils/workPath'
import NotFound from './NotFound'
import Gallery from '../components/Gallery'
import Video from '../components/Video'
import WorkNav from '../components/WorkNav'
import { parseVideo } from '../utils/video'
import ModelErrorBoundary from '../components/ModelErrorBoundary'

// 3D model viewer is big, only load it when entering a page with a model
const ModelViewer = lazy(() => import('../components/ModelViewer'))

// Markdown 裡的圖片和影片：
// 只寫檔名（例如 02.png）會自動找 works/<分類>/<作品id>/02.png
// 寫完整路徑（works/...）或網址（https://...）就照原樣
function makeMarkdownOptions(work) {
  const resolve = (url) => {
    if (/^(https?:|#|mailto:)/.test(url)) return url
    return workPath(work, url)
  }

  const urlTransform = (url) => {
    const resolved = resolve(url)
    return /^(https?:|#|mailto:|\/)/.test(resolved) ? defaultUrlTransform(resolved) : asset(resolved)
  }

  // 判斷是不是影片時，要用拿掉 base 之後的路徑
  const stripBase = (src) => src.replace(import.meta.env.BASE_URL, '')

  const components = {
    img: ({ src, alt }) => {
      const original = stripBase(src)
      if (parseVideo(original)) return <Video src={original} title={alt} />
      return <img src={src} alt={alt} loading="lazy" />
    },
    // 影片是 block 元素，不能包在 <p> 裡
    p: ({ node, children }) => {
      const only = node.children.length === 1 && node.children[0]
      if (only?.tagName === 'img' && parseVideo(stripBase(only.properties.src))) return <>{children}</>
      return <p>{children}</p>
    },
  }

  return { urlTransform, components }
}

function WorkDetail() {
  const { id } = useParams()
  const work = works.find((w) => w.id === id)

  if (!work) return <NotFound />

  const text = content[work.id]
  const markdown = makeMarkdownOptions(work)

  return (
    <main className="mx-auto max-w-5xl px-6 pb-24 pt-10">
      <title>{`${work.title} | My 3D Portfolio`}</title>
      <Link to="/" className="text-sm text-neutral-400 transition hover:text-white">
        ← Back to Home
      </Link>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="mt-8"
      >
        <p className="text-sm text-violet-400">{work.year}</p>
        <h1 className="mt-2 text-4xl font-bold tracking-tight md:text-5xl">{work.title}</h1>
        <p className="mt-3 text-lg text-neutral-400">{work.summary}</p>
        <ul className="mt-5 flex flex-wrap gap-2">
          {work.tools.map((tool) => (
            <li key={tool} className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-sm">
              {tool}
            </li>
          ))}
        </ul>
      </motion.div>

      {/* 最上面的大圖：有填 hero 就用 hero（可以是圖片或影片），沒填就用 cover */}
      <motion.div
        initial={{ opacity: 0, scale: 0.97 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, delay: 0.1 }}
        className="mt-10"
      >
        {work.hero && parseVideo(work.hero) ? (
          <Video src={work.hero} title={work.title} />
        ) : (
          <img
            src={asset(work.hero ?? work.cover)}
            alt={work.title}
            className="w-full rounded-2xl border border-white/10"
          />
        )}
      </motion.div>

      {text && (
        <article className="prose prose-invert prose-lg mt-14 max-w-3xl prose-headings:tracking-tight prose-a:text-violet-400 prose-img:rounded-xl prose-img:border prose-img:border-white/10">
          <Markdown urlTransform={markdown.urlTransform} components={markdown.components}>{text}</Markdown>
        </article>
      )}

      {work.videos?.length > 0 && (
        <section className="mt-16">
          <h2 className="text-xs uppercase tracking-widest text-neutral-500">Videos</h2>
          <div className="mt-4 space-y-6">
            {work.videos.map((src) => (
              <Video key={src} src={src} title={work.title} />
            ))}
          </div>
        </section>
      )}

      {work.images?.length > 0 && (
        <section className="mt-16">
          <h2 className="text-3xl font-bold tracking-tight text-neutral-100">Gallery</h2>
          <div className="mt-4">
            <Gallery items={work.images} title={work.title} />
          </div>
        </section>
      )}

      {work.model && (
        <section className="mt-16">
          <h2 className="text-3xl font-bold tracking-tight text-neutral-100">3D model</h2>
          <p className="mt-2 text-neutral-400">Drag to rotate, scroll to zoom</p>
          <div className="mt-4 h-[60vh] overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-b from-neutral-900 to-neutral-950">
            <ModelErrorBoundary>
              <Suspense fallback={<p className="p-6 text-neutral-500">Loading 3D viewer…</p>}>
                <ModelViewer url={asset(work.model)} />
              </Suspense>
            </ModelErrorBoundary>
          </div>
        </section>
      )}
      <WorkNav currentId={work.id} />
    </main>
  )
}

export default WorkDetail
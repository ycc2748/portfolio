import { asset } from '../utils/asset'
import { parseVideo } from '../utils/video'

function Video({ src, title = '' }) {
  const video = parseVideo(src)
  if (!video) return null

  const frame = 'aspect-video w-full overflow-hidden rounded-xl border border-white/10 bg-black'

  if (video.type === 'youtube' || video.type === 'vimeo') {
    const url =
      video.type === 'youtube'
        ? `https://www.youtube-nocookie.com/embed/${video.id}`
        : `https://player.vimeo.com/video/${video.id}`
    return (
      <iframe
        src={url}
        title={title}
        className={frame}
        allow="autoplay; fullscreen; picture-in-picture"
        allowFullScreen
      />
    )
  }

  // 本機影片：靜音、自動循環播放，像 GIF 一樣；也可以按控制列播放聲音
  return (
    <video
      src={asset(src)}
      className={frame}
      controls
      autoPlay
      muted
      loop
      playsInline
      preload="metadata"
    />
  )
}

export default Video

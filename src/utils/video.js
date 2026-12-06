// check if a URL is a video and return how to play it
export function parseVideo(src) {
  // YouTube：Support youtu.be/ID、youtube.com/watch?v=ID、youtube.com/shorts/ID
  const yt = src.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|shorts\/|embed\/))([\w-]{11})/)
  if (yt) return { type: 'youtube', id: yt[1] }

  // Vimeo：vimeo.com/123456
  const vimeo = src.match(/vimeo\.com\/(\d+)/)
  if (vimeo) return { type: 'vimeo', id: vimeo[1] }

  // Local video files: .mp4, .webm, .mov
  if (/\.(mp4|webm|mov)$/i.test(src)) return { type: 'file' }

  return null
}

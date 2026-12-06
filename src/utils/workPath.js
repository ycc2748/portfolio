// fullfill the file name of the work to a complete path:
//   '01.png' → 'works/<category>/<id>/01.png'
// if the file is already a URL (http...) or a complete path (works/... or /...), it will not be changed.
export function workPath(work, file) {
  if (file === null || file === undefined) return file

  const folder = `works/${work.category}/${work.id}`

  // number → <id>_<three digits>.png, e.g. 1 → <id>_001.png
  if (typeof file === 'number') {
    return `${folder}/${work.id}_${String(file).padStart(3, '0')}.png`
  }

  if (/^(https?:|\/|works\/)/.test(file)) return file
  return `${folder}/${file}`
}

// fullfill all file fields in a work data to a complete path
export function withPaths(work) {
  const p = (file) => workPath(work, file)
  return {
    ...work,
    cover: p(work.cover),
    hero: p(work.hero),
    model: p(work.model),
    images: (work.images ?? []).map(p),
    videos: (work.videos ?? []).map(p),
  }
}
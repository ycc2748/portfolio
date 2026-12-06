// Automatically read all .md files in src/content (including subfolders)
// The filename is the work's id, e.g., content/scene/db.md corresponds to id: 'db'
// Subfolders are only for organization, their names do not affect the mapping
const files = import.meta.glob('../content/**/*.md', {
  query: '?raw',
  import: 'default',
  eager: true,
})

const content = {}
for (const path in files) {
  const id = path.split('/').pop().replace('.md', '')
  if (content[id]) {
    console.warn(`Content already has a file with id ${id}. The following file will overwrite it: ${path}`)
  }
  content[id] = files[path]
}

export default content
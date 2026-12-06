import works from './works'
import categories from './categories'

// A list of works ordered according to the home page (first by category order, then by the order in works.js within the same category)
// This list is used to navigate between works in the same order as they appear on the home page.
const orderedWorks = categories.flatMap((cat) =>
  works.filter((w) => w.category === cat.id),
)

export default orderedWorks
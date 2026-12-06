import { Link } from 'react-router'

function NotFound() {
  return (
    <main className="mx-auto max-w-6xl px-6 py-32 text-center">
      <title>Page Not Found | My 3D Practice Book</title>
      <h1 className="text-6xl font-bold">404</h1>
      <p className="mt-4 text-neutral-400">Can't find the page you're looking for.</p>
      <Link to="/" className="mt-8 inline-block text-violet-400 hover:text-violet-300">
        回到首頁
      </Link>
    </main>
  )
}

export default NotFound

import { Link, NavLink } from 'react-router'

const links = [
  { to: '/', label: 'Works' },
  { to: '/about', label: 'About me' },
]

function Navbar() {
  return (
    <nav className="sticky top-0 z-20 bg-secondary">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <Link to="/" className="font-semibold tracking-tight text-white">
          Bubble<span className="text-violet-200">.</span>renders
        </Link>

        <div className="flex items-center gap-1">
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end
              className={({ isActive }) =>
                `rounded-full px-4 py-1.5 text-sm transition ${
                  isActive
                    ? 'bg-white text-violet-700'
                    : 'text-white/70 hover:bg-white/10 hover:text-white'
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </div>
      </div>
    </nav>
  )
}

export default Navbar
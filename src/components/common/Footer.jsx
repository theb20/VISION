import { Link } from 'react-router-dom'

const Footer = () => {
  const navItems = [
    { to: '/', label: 'Accueil' },
    { to: '/projects', label: 'Projets' },
    { to: '/services', label: 'Services' },
    { to: '/contact', label: 'Contact' },
    { to: '/about', label: 'À propos' },
  ]

  return (
    <footer className="bg-black text-white mt-auto">
      <div className="container mx-auto px-4 sm:px-6 py-12 sm:py-16 text-center">
        <div className="flex justify-center">
          <img
            src="/logo-vision.png"
            className="h-10 w-auto sm:h-12"
            alt="logo vision plus studio"
          />
        </div>

        <nav aria-label="Navigation footer" className="mt-8">
          <ul className="flex flex-wrap justify-center gap-x-8 gap-y-3 text-sm text-white/80 list-none m-0 p-0">
            {navItems.map((item) => (
              <li key={item.to}>
                <Link to={item.to} className="hover:text-white transition">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <a
            className="h-11 w-11 inline-flex items-center justify-center rounded-full border border-white/20 hover:border-white/40 hover:bg-white/5 transition"
            href="https://facebook.com"
            target="_blank"
            rel="noreferrer"
            aria-label="Facebook"
            title="Facebook"
          >
            <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current" aria-hidden="true">
              <path d="M13.5 22v-7.2h2.4l.36-2.8H13.5V10.2c0-.8.22-1.34 1.36-1.34H16.4V6.35c-.27-.04-1.2-.12-2.28-.12-2.26 0-3.8 1.38-3.8 3.9V12H8v2.8h2.32V22h3.18Z" />
            </svg>
          </a>

          <a
            className="h-11 w-11 inline-flex items-center justify-center rounded-full border border-white/20 hover:border-white/40 hover:bg-white/5 transition"
            href="https://instagram.com"
            target="_blank"
            rel="noreferrer"
            aria-label="Instagram"
            title="Instagram"
          >
            <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current" aria-hidden="true">
              <path d="M7.5 2h9A5.5 5.5 0 0 1 22 7.5v9A5.5 5.5 0 0 1 16.5 22h-9A5.5 5.5 0 0 1 2 16.5v-9A5.5 5.5 0 0 1 7.5 2Zm0 2A3.5 3.5 0 0 0 4 7.5v9A3.5 3.5 0 0 0 7.5 20h9a3.5 3.5 0 0 0 3.5-3.5v-9A3.5 3.5 0 0 0 16.5 4h-9Zm10.75 1.75a1 1 0 1 1 0 2 1 1 0 0 1 0-2ZM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10Zm0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6Z" />
            </svg>
          </a>

          <a
            className="h-11 w-11 inline-flex items-center justify-center rounded-full border border-white/20 hover:border-white/40 hover:bg-white/5 transition"
            href="https://x.com"
            target="_blank"
            rel="noreferrer"
            aria-label="X"
            title="X"
          >
            <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current" aria-hidden="true">
              <path d="M18.9 2H22l-6.8 7.8L23 22h-6.3l-4.9-6.4L6.3 22H3.1l7.3-8.4L1 2h6.4l4.4 5.7L18.9 2Zm-1.1 18h1.7L6.1 3.9H4.3L17.8 20Z" />
            </svg>
          </a>

          <a
            className="h-11 w-11 inline-flex items-center justify-center rounded-full border border-white/20 hover:border-white/40 hover:bg-white/5 transition"
            href="mailto:contact@visionplus.studio"
            aria-label="Email"
            title="Email"
          >
            <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current" aria-hidden="true">
              <path d="M4 6.5A2.5 2.5 0 0 1 6.5 4h11A2.5 2.5 0 0 1 20 6.5v11A2.5 2.5 0 0 1 17.5 20h-11A2.5 2.5 0 0 1 4 17.5v-11Zm2.7-.5a.5.5 0 0 0-.3.9l5.3 3.6a1.5 1.5 0 0 0 1.6 0l5.3-3.6a.5.5 0 0 0-.3-.9H6.7Zm11.8 2.7-4.1 2.8a3.5 3.5 0 0 1-3.8 0L6.5 8.7V17.5c0 .28.22.5.5.5h11a.5.5 0 0 0 .5-.5V8.7Z" />
            </svg>
          </a>

          <a
            className="h-11 w-11 inline-flex items-center justify-center rounded-full border border-white/20 hover:border-white/40 hover:bg-white/5 transition"
            href="https://youtube.com"
            target="_blank"
            rel="noreferrer"
            aria-label="YouTube"
            title="YouTube"
          >
            <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current" aria-hidden="true">
              <path d="M21.6 7.2a3 3 0 0 0-2.1-2.1C17.7 4.6 12 4.6 12 4.6s-5.7 0-7.5.5A3 3 0 0 0 2.4 7.2 31.2 31.2 0 0 0 2 12c0 1.6.13 3.2.4 4.8a3 3 0 0 0 2.1 2.1c1.8.5 7.5.5 7.5.5s5.7 0 7.5-.5a3 3 0 0 0 2.1-2.1c.27-1.6.4-3.2.4-4.8s-.13-3.2-.4-4.8ZM10 15.4V8.6L16 12l-6 3.4Z" />
            </svg>
          </a>

          <button
            type="button"
            className="h-11 px-6 rounded-full border border-white/40 text-sm font-semibold hover:bg-white/10 transition"
          >
            English
          </button>
        </div>

        <div className="mt-12 text-xs text-white/70">
          Copyright © {new Date().getFullYear()} Vision+ Studio
        </div>
      </div>
    </footer>
  )
}

export default Footer;

import { useState } from 'react'

const links = ['Products', 'Deals', 'Support', 'Contact']

export default function Header() {
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-0 z-10 border-b border-slate-200 bg-white">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
        <a
          href="#"
          className="text-xl font-bold text-indigo-600 hover:text-indigo-500 transition duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
        >
          TechNova
        </a>

        <nav className="hidden md:block" aria-label="Main">
          <ul className="flex gap-8">
            {links.map((link) => (
              <li key={link}>
                <a
                  href="#"
                  className="font-medium text-slate-600 hover:text-indigo-600 transition duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
                >
                  {link}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <button
          type="button"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? 'Close menu' : 'Open menu'}
          className="rounded-md p-2 text-slate-700 hover:bg-slate-100 transition duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 md:hidden"
        >
          <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            {open ? (
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 6l12 12M18 6L6 18" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </div>

      {open && (
        <nav id="mobile-menu" className="border-t border-slate-200 md:hidden" aria-label="Mobile">
          <ul className="flex flex-col px-4 py-2">
            {links.map((link) => (
              <li key={link}>
                <a
                  href="#"
                  className="block rounded-md px-2 py-3 font-medium text-slate-700 hover:bg-slate-100 hover:text-indigo-600 transition duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
                >
                  {link}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  )
}

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X } from 'lucide-react'

const navLinks = [
  { label: 'ABOUT', href: '#about' },
  { label: 'WORK', href: '#work' },
  { label: 'CONTACT', href: '#contact' },
]

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false)

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
    setMobileOpen(false)
  }

  const handleLinkClick = (e, href) => {
    e.preventDefault()
    setMobileOpen(false)
    const target = document.querySelector(href)
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <header className="fixed top-0 left-0 w-full h-24 z-50 bg-[#0f1115]/80 backdrop-blur-md border-b border-white/10">
      <div className="max-w-7xl mx-auto h-full px-6 md:px-10 flex items-center justify-between">
        {/* Logo */}
        <button
          onClick={scrollToTop}
          className="font-display text-2xl font-bold tracking-tighter text-white cursor-pointer select-none focus:outline-none uppercase"
          aria-label="Scroll to top"
        >
          rs rafiul<span className="text-[#00df8f]">.</span>
        </button>

        {/* Desktop Nav Links + Action Button */}
        <div className="hidden md:flex items-center gap-10">
          <nav className="flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={(e) => handleLinkClick(e, link.href)}
                className="text-sm font-semibold text-gray-300 uppercase tracking-widest hover:text-[#00df8f] transition-colors duration-200"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Far-right circular button with neon green dot */}
          <motion.a
            href="#contact"
            onClick={(e) => handleLinkClick(e, '#contact')}
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.94 }}
            className="w-11 h-11 rounded-full bg-[#14181f] border border-white/10 flex items-center justify-center hover:border-[#00df8f]/60 hover:shadow-[0_0_20px_rgba(0,223,143,0.25)] transition-all duration-300"
            aria-label="Available for work — Contact"
            title="Available for projects"
          >
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#00df8f] opacity-75" />
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#00df8f]" />
            </span>
          </motion.a>
        </div>

        {/* Mobile Controls */}
        <div className="flex md:hidden items-center gap-3">
          <a
            href="#contact"
            onClick={(e) => handleLinkClick(e, '#contact')}
            className="w-9 h-9 rounded-full bg-[#14181f] border border-white/10 flex items-center justify-center"
            aria-label="Available for work"
          >
            <span className="h-2 w-2 rounded-full bg-[#00df8f]" />
          </a>
          <button
            onClick={() => setMobileOpen((prev) => !prev)}
            className="w-10 h-10 rounded-full bg-[#14181f] border border-white/10 flex items-center justify-center text-gray-300 hover:text-[#00df8f] transition-colors"
            aria-label="Toggle navigation menu"
          >
            {mobileOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25 }}
            className="md:hidden bg-[#0f1115]/95 backdrop-blur-xl border-b border-white/10 px-6 py-6"
          >
            <nav className="flex flex-col gap-5">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={(e) => handleLinkClick(e, link.href)}
                  className="text-sm font-semibold text-gray-300 uppercase tracking-widest hover:text-[#00df8f] transition-colors"
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}

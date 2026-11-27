import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'

const menuLinks = [
  { label: 'Home', href: '#' },
  { label: 'About', href: '#about' },
  { label: 'Work', href: '#work' },
  { label: 'Contact', href: '#contact' },
]

const socialLinks = [
  { label: 'Facebook', href: 'https://www.facebook.com/rs.rafiul.257136' },
  { label: 'GitHub', href: 'https://github.com/rsrafiul' },
  { label: 'WhatsApp (+880 1302-765044)', href: 'https://wa.me/8801302765044' },
]

export default function Footer() {
  return (
    <footer
      id="contact"
      className="relative pt-32 pb-10 border-t border-white/10 overflow-hidden bg-[#0d1116]"
    >
      {/* Massive Background Graphic */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none absolute inset-x-0 bottom-0 flex justify-center overflow-hidden"
      >
        <span className="font-display font-bold text-[25vw] leading-[0.78] tracking-tighter text-white opacity-[0.05] whitespace-nowrap">
          CONTACT
        </span>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-10">
        {/* Top Row */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.7 }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-14 pb-24"
        >
          {/* Left: Heading, Bio, Email CTA */}
          <div className="lg:col-span-7">
            <span className="inline-block text-xs font-semibold uppercase tracking-widest text-[#00df8f] mb-4">
              // Start a Conversation
            </span>
            <h2 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold tracking-tighter leading-[0.9] text-white mb-6">
              HOW CAN I HELP<span className="text-[#00df8f]">?</span>
            </h2>
            <p className="text-gray-400 text-base sm:text-lg leading-relaxed max-w-lg mb-9">
              Available for select product design partnerships, interactive
              brand experiences, and design engineering collaborations worldwide.
            </p>

            <motion.a
              href="mailto:rafiul6300@gmail.com"
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              className="inline-flex items-center gap-3 px-8 py-4 rounded-full bg-white text-[#0d1116] font-semibold text-sm tracking-wide hover:bg-[#00df8f] transition-colors duration-300"
            >
              <span>rafiul6300@gmail.com</span>
              <ArrowUpRight size={16} />
            </motion.a>
          </div>

          {/* Right: Two-column grid of links */}
          <div className="lg:col-span-5 grid grid-cols-2 gap-10 lg:justify-items-end">
            <div>
              <h3 className="text-xs font-semibold uppercase tracking-widest text-gray-400 mb-5">
                Menu
              </h3>
              <ul className="space-y-3.5">
                {menuLinks.map((item) => (
                  <li key={item.label}>
                    <a
                      href={item.href}
                      className="text-sm font-medium text-gray-300 hover:text-[#00df8f] transition-colors"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-semibold uppercase tracking-widest text-gray-400 mb-5">
                Socials
              </h3>
              <ul className="space-y-3.5">
                {socialLinks.map((item) => (
                  <li key={item.label}>
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 text-sm font-medium text-gray-300 hover:text-[#00df8f] transition-colors"
                    >
                      <span>{item.label}</span>
                      <ArrowUpRight size={13} className="opacity-60" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </motion.div>

        {/* Bottom Row */}
        <div className="pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-gray-400">
          <p>© 2026 rs rafiul Portfolio. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <a href="#contact" className="hover:text-white transition-colors">
              Privacy Policy
            </a>
            <a href="#contact" className="hover:text-white transition-colors">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}

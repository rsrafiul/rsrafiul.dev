import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import profileImg from '../assets/profile.jpg'

export default function Hero() {
  const scrollToSection = (id) => {
    const el = document.querySelector(id)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-[#0d1116] bg-grid-pattern pt-24 pb-16">
      {/* Subtle Ambient Glow */}
      <div className="pointer-events-none absolute -top-40 left-1/2 -translate-x-1/2 w-[700px] h-[500px] rounded-full bg-[#00df8f]/[0.04] blur-[140px]" />

      {/* Massive Background Typography Graphic */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none absolute inset-0 flex items-center justify-center overflow-hidden"
      >
        <span className="font-display font-bold text-[20vw] leading-none tracking-tighter text-white opacity-[0.02] whitespace-nowrap">
          DESIGN
        </span>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto w-full px-6 md:px-10 grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-12 items-center">
        {/* Left Column: Text Content */}
        <motion.div
          initial={{ opacity: 0, x: -45 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col items-start"
        >
          {/* Subheading */}
          <div className="inline-flex items-center gap-2.5 mb-6 px-4 py-2 rounded-full bg-white/[0.03] border border-white/10">
            <span className="w-2 h-2 rounded-full bg-[#00df8f] shadow-[0_0_8px_#00df8f]" />
            <span className="text-xs font-semibold uppercase tracking-widest text-gray-300">
              UX/UI DESIGNER
            </span>
          </div>

          {/* Main Heading */}
          <h1 className="font-display font-bold tracking-tighter leading-[0.9] text-5xl sm:text-6xl md:text-7xl xl:text-[5.25rem] mb-7">
            <span className="block text-white">DIGITAL</span>
            <span className="block mt-1">
              <span
                className="text-transparent"
                style={{ WebkitTextStroke: '2px #00df8f' }}
              >
                EXPERIENCES
              </span>
              <span className="text-[#00df8f]">.</span>
            </span>
          </h1>

          {/* Body */}
          <p className="text-gray-400 text-base sm:text-lg leading-relaxed max-w-lg mb-10">
            Crafting high-precision interfaces, tactile micro-interactions, and
            brand-defining digital products where engineering rigor meets
            editorial aesthetics.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-wrap items-center gap-4">
            <motion.button
              onClick={() => scrollToSection('#work')}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.97 }}
              className="group inline-flex items-center gap-3 px-7 py-4 rounded-full bg-gradient-to-r from-[#00df8f] to-[#00b373] text-[#0d1116] font-semibold text-sm tracking-wide shadow-[0_0_25px_rgba(0,223,143,0.28)] cursor-pointer"
            >
              <span>View My Work</span>
              <span className="w-6 h-6 rounded-full bg-[#0d1116]/20 flex items-center justify-center text-white transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                <ArrowUpRight size={15} />
              </span>
            </motion.button>

            <motion.button
              onClick={() => scrollToSection('#contact')}
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              className="inline-flex items-center gap-3 px-7 py-4 rounded-full bg-[#14181f] border border-white/15 text-white font-semibold text-sm tracking-wide hover:border-[#00df8f]/60 transition-colors cursor-pointer"
            >
              <span className="w-2 h-2 rounded-full bg-[#00df8f]" />
              <span>Contact Me</span>
            </motion.button>
          </div>
        </motion.div>

        {/* Right Column: Interactive Draggable ID Card */}
        <motion.div
          initial={{ opacity: 0, x: 45 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.85, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          className="relative flex justify-center lg:justify-end items-center pt-10 lg:pt-0"
        >
          <motion.div
            drag
            dragElastic={0.2}
            dragConstraints={{ top: -30, bottom: 30, left: -30, right: 30 }}
            dragTransition={{ bounceStiffness: 600, bounceDamping: 20 }}
            animate={{ y: [0, -15, 0], rotateZ: [-1, 1, -1] }}
            transition={{
              repeat: Infinity,
              duration: 5.5,
              ease: 'easeInOut',
            }}
            whileHover={{ cursor: 'grab' }}
            whileDrag={{ cursor: 'grabbing', scale: 1.02 }}
            className="relative w-[300px] sm:w-[340px] select-none"
          >
            {/* Lanyard Strip extending upwards out of screen */}
            <div className="pointer-events-none absolute left-1/2 -translate-x-1/2 -top-[420px] flex flex-col items-center z-20">
              {/* Strap */}
              <div className="w-8 h-[390px] bg-gradient-to-b from-[#0d1116] via-[#1a202c] to-[#14181f] border-x border-white/10 shadow-xl flex justify-center">
                <div className="w-px h-full bg-[#00df8f]/20" />
              </div>
              {/* Metallic Clasp */}
              <div className="w-11 h-7 rounded-md bg-gradient-to-b from-zinc-600 to-zinc-800 border border-white/20 shadow-lg flex items-center justify-center">
                <div className="w-5 h-1.5 rounded-full bg-[#0d1116]" />
              </div>
            </div>

            {/* Physical ID Badge Container */}
            <div className="relative rounded-3xl bg-[#14181f] p-3 border border-white/10 shadow-[0_30px_80px_rgba(0,0,0,0.65)]">
              {/* Inner Border */}
              <div className="relative rounded-2xl overflow-hidden border border-white/10 bg-[#0d1116]">
                {/* Top Punch Slot & Status */}
                <div className="absolute top-3 left-0 right-0 z-20 px-4 flex items-center justify-between">
                  <span className="text-[10px] font-semibold uppercase tracking-widest text-white/70 bg-black/50 backdrop-blur-md px-2.5 py-1 rounded-full border border-white/10">
                    ID // 001
                  </span>
                  <div className="w-10 h-2 rounded-full bg-[#0d1116]/90 border border-white/15" />
                  <span className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-widest text-[#00df8f] bg-black/50 backdrop-blur-md px-2.5 py-1 rounded-full border border-white/10">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#00df8f]" />
                    ACTIVE
                  </span>
                </div>

                {/* Portrait Image */}
                <div className="relative h-[380px] sm:h-[420px] w-full overflow-hidden">
                  <img
                    src={profileImg}
                    alt="rs rafiul — Lead UX/UI Designer"
                    draggable={false}
                    className="w-full h-full object-cover object-center grayscale contrast-125 brightness-90"
                  />
                  {/* Subtle Neon Tint */}
                  <div className="absolute inset-0 bg-gradient-to-tr from-[#00df8f]/10 via-transparent to-transparent mix-blend-screen" />

                  {/* Bottom Dark Gradient Overlay */}
                  <div className="absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-[#0d1116] via-[#0d1116]/85 to-transparent flex flex-col justify-end p-6">
                    <p className="font-display text-3xl font-bold tracking-tight text-white">
                      rs rafiul<span className="text-[#00df8f]">.</span>
                    </p>
                    <p className="text-xs uppercase tracking-widest text-gray-400 mt-1">
                      Lead UX/UI Designer
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Subtle Drag Hint */}
            <p className="text-center text-[11px] uppercase tracking-widest text-gray-500 mt-4">
              Drag badge to interact
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

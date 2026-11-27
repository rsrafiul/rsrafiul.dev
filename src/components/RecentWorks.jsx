import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'

const projects = [
  {
    id: 1,
    category: 'FINTECH ARCHITECTURE',
    title: 'NOVA QUANTUM LEDGER',
    description:
      'A real-time institutional trading terminal and spatial portfolio dashboard engineered for sub-millisecond clarity and dark-mode ergonomics.',
    tags: ['UI/UX Design', 'Design System', 'Framer Motion', 'React'],
    image:
      'https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=800&auto=format&fit=crop',
  },
  {
    id: 2,
    category: 'CINEMATIC COMMERCE',
    title: 'AETHER STUDIO',
    description:
      'Editorial flagship e-commerce experience for an avant-garde audio hardware label, featuring 3D product staging and fluid page transitions.',
    tags: ['Art Direction', '3D Prototyping', 'Tailwind CSS', 'WebGL'],
    image:
      'https://images.unsplash.com/photo-1542204165-65bf26472b9b?q=80&w=800&auto=format&fit=crop',
  },
  {
    id: 3,
    category: 'MEDIA & PUBLISHING',
    title: 'MONOLITH JOURNAL',
    description:
      'An interactive digital publication exploring brutalist architecture and contemporary industrial design through kinetic typography.',
    tags: ['Editorial UI', 'Typography', 'Motion Design', 'Figma'],
    image:
      'https://images.unsplash.com/photo-1504711434969-e33886168f5c?q=80&w=800&auto=format&fit=crop',
  },
  {
    id: 4,
    category: 'SPATIAL PLATFORM',
    title: 'KINETIC ARCHITECTS',
    description:
      'Portfolio and project archive for a global architectural collective, pairing razor-sharp grid geometry with tactile gesture navigation.',
    tags: ['Brand Identity', 'UX Strategy', 'React.js', 'Interactions'],
    image:
      'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=800&auto=format&fit=crop',
  },
]

export default function RecentWorks() {
  const [activeIdx, setActiveIdx] = useState(0)
  const activeProject = projects[activeIdx]

  const handleCardClick = (index, diff) => {
    if (diff === 0) {
      setActiveIdx((prev) => (prev + 1) % projects.length)
    } else {
      setActiveIdx(index)
    }
  }

  return (
    <section id="work" className="py-32 px-6 md:px-10 max-w-7xl mx-auto">
      {/* Top Header */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-100px' }}
        transition={{ duration: 0.6 }}
        className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-16"
      >
        <div>
          <span className="inline-block text-xs font-semibold uppercase tracking-widest text-[#00df8f] mb-3">
            // Selected Case Studies
          </span>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold tracking-tighter leading-[0.9] text-white">
            RECENT WORKS<span className="text-[#00df8f]">.</span>
          </h2>
        </div>

        <motion.a
          href="#contact"
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.97 }}
          className="inline-flex items-center gap-2.5 self-start sm:self-auto px-6 py-3 rounded-full bg-[#14181f] border border-white/10 text-xs font-semibold uppercase tracking-widest text-gray-200 hover:border-[#00df8f] hover:text-[#00df8f] transition-colors"
        >
          <span>View All Projects</span>
          <ArrowUpRight size={15} />
        </motion.a>
      </motion.div>

      {/* Split Grid: 7 Cols Stack + 5 Cols Details */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        {/* Left Side: 3D Stacked Card Interactive Deck */}
        <div className="lg:col-span-7 flex flex-col">
          <div
            className="relative w-full h-[340px] sm:h-[450px] md:h-[480px]"
            style={{ perspective: '1200px' }}
          >
            {projects.map((project, index) => {
              const diff = (index - activeIdx + projects.length) % projects.length
              const isFront = diff === 0

              return (
                <motion.div
                  key={project.id}
                  onClick={() => handleCardClick(index, diff)}
                  animate={{
                    y: diff * 35,
                    scale: 1 - diff * 0.05,
                    rotateX: diff * 2,
                    opacity: 1 - diff * 0.14,
                  }}
                  transition={{
                    duration: 0.65,
                    ease: [0.32, 0.72, 0, 1],
                  }}
                  style={{
                    zIndex: projects.length - diff,
                    transformOrigin: 'top center',
                  }}
                  whileHover={isFront ? { y: -4 } : { y: diff * 35 - 6 }}
                  className="absolute inset-0 rounded-3xl overflow-hidden border border-white/10 bg-[#14181f] shadow-[0_25px_60px_rgba(0,0,0,0.65)] cursor-pointer select-none"
                >
                  <img
                    src={project.image}
                    alt={project.title}
                    draggable={false}
                    className="w-full h-full object-cover object-center"
                  />
                  {/* Subtle Gradient & Index Badge */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0d1116]/85 via-transparent to-black/20" />
                  <div className="absolute top-5 left-5 px-3 py-1.5 rounded-full bg-[#0d1116]/75 backdrop-blur-md border border-white/10 text-[11px] font-semibold uppercase tracking-widest text-gray-200">
                    0{index + 1} / 0{projects.length}
                  </div>
                  {isFront && (
                    <div className="absolute bottom-5 right-5 px-3 py-1.5 rounded-full bg-[#0d1116]/75 backdrop-blur-md border border-white/10 text-[11px] font-semibold uppercase tracking-widest text-[#00df8f]">
                      Click to Cycle
                    </div>
                  )}
                </motion.div>
              )
            })}
          </div>

          {/* Navigation Dot Indicator */}
          <div className="flex items-center justify-center sm:justify-start gap-3 mt-14 pt-2">
            {projects.map((project, index) => {
              const isActive = index === activeIdx
              return (
                <button
                  key={project.id}
                  onClick={() => setActiveIdx(index)}
                  aria-label={`Select project ${project.title}`}
                  className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                    isActive
                      ? 'w-10 bg-[#00df8f] shadow-[0_0_12px_rgba(0,223,143,0.6)]'
                      : 'w-2.5 bg-white/20 hover:bg-white/40'
                  }`}
                />
              )
            })}
          </div>
        </div>

        {/* Right Side: Description Panel (Raw text, no background/borders, anchored top) */}
        <div className="lg:col-span-5 flex items-start pt-2">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeProject.id}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -18 }}
              transition={{ duration: 0.35, ease: [0.32, 0.72, 0, 1] }}
              className="w-full"
            >
              <span className="inline-block text-xs font-semibold uppercase tracking-widest text-[#00df8f] mb-4">
                {activeProject.category}
              </span>

              <h3 className="font-display text-3xl sm:text-4xl font-bold tracking-tighter leading-[0.95] text-white mb-6">
                {activeProject.title}
              </h3>

              <p className="text-gray-400 text-base sm:text-lg leading-relaxed mb-8">
                {activeProject.description}
              </p>

              {/* Tags */}
              <div className="flex flex-wrap gap-2.5 mb-10">
                {activeProject.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-3.5 py-1.5 rounded-full bg-[#14181f] border border-white/10 text-xs font-medium text-gray-300"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {/* Explore Project Button */}
              <motion.a
                href="#contact"
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.97 }}
                className="inline-flex items-center gap-3 px-7 py-4 rounded-full bg-gradient-to-r from-[#00df8f] to-[#00b373] text-[#0d1116] font-semibold text-sm tracking-wide shadow-[0_0_25px_rgba(0,223,143,0.22)]"
              >
                <span>Explore Project</span>
                <ArrowUpRight size={16} />
              </motion.a>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}

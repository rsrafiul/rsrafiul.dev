import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Plus, Minus } from 'lucide-react'

const stages = [
  {
    number: '01',
    title: 'BRIEFING',
    description:
      'We begin by aligning on business objectives, audience psychology, technical constraints, and brand positioning to establish an unambiguous creative brief.',
  },
  {
    number: '02',
    title: 'ANALYTICS',
    description:
      'Deep-dive competitor benchmarking, funnel audits, and user journey mapping uncover friction points and high-leverage opportunities before a single wireframe is drawn.',
  },
  {
    number: '03',
    title: 'PROTOTYPING',
    description:
      'Interactive low-to-mid fidelity structural prototypes validate information architecture, user flows, and core micro-interactions early in the lifecycle.',
  },
  {
    number: '04',
    title: 'DESIGN',
    description:
      'High-craft visual direction, bespoke typography, dark-mode color systems, and motion choreography converge into a cohesive, scalable Figma design system.',
  },
  {
    number: '05',
    title: 'ADAPTIVE',
    description:
      'Every layout, grid, and interactive component is precision-tuned across desktop, tablet, and mobile viewports with fluid breakpoints and 60fps performance.',
  },
  {
    number: '06',
    title: 'THE FINAL',
    description:
      'Production-ready React & Tailwind implementation, rigorous QA, accessibility checks, and seamless deployment—delivering a digital product built to endure.',
  },
]

export default function Services() {
  const [openIndex, setOpenIndex] = useState(0)

  const toggleStage = (index) => {
    setOpenIndex((prev) => (prev === index ? null : index))
  }

  return (
    <section className="py-32 px-6 md:px-10">
      <div className="max-w-4xl mx-auto">
        {/* Centered Heading */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.7 }}
          className="text-center mb-20"
        >
          <span className="inline-block text-xs font-semibold uppercase tracking-widest text-[#00df8f] mb-4">
            // Process & Methodology
          </span>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold tracking-tighter leading-[0.95] text-white">
            STAGES OF WEBSITE{' '}
            <span
              className="text-transparent block sm:inline"
              style={{ WebkitTextStroke: '1.5px #00df8f' }}
            >
              DEVELOPMENT
            </span>
          </h2>
        </motion.div>

        {/* Accordion List */}
        <div className="divide-y divide-white/10 border-y border-white/10">
          {stages.map((stage, index) => {
            const isOpen = openIndex === index

            return (
              <motion.div
                key={stage.number}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-100px' }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                className="py-6 sm:py-8"
              >
                <button
                  onClick={() => toggleStage(index)}
                  className="w-full flex items-center justify-between gap-6 text-left group cursor-pointer focus:outline-none"
                  aria-expanded={isOpen}
                >
                  <div className="flex items-baseline gap-5 sm:gap-8">
                    <span className="text-xs sm:text-sm font-semibold tracking-widest text-[#00df8f]">
                      {stage.number}
                    </span>
                    <span
                      className={`font-display text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight transition-colors duration-200 ${
                        isOpen
                          ? 'text-white'
                          : 'text-gray-300 group-hover:text-white'
                      }`}
                    >
                      {stage.title}
                    </span>
                  </div>

                  <span
                    className={`w-10 h-10 shrink-0 rounded-full border flex items-center justify-center transition-all duration-300 ${
                      isOpen
                        ? 'border-[#00df8f] bg-[#00df8f]/10 text-[#00df8f]'
                        : 'border-white/15 bg-[#14181f] text-gray-300 group-hover:border-[#00df8f]/60 group-hover:text-[#00df8f]'
                    }`}
                  >
                    {isOpen ? <Minus size={18} /> : <Plus size={18} />}
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.35, ease: [0.32, 0.72, 0, 1] }}
                      className="overflow-hidden"
                    >
                      <p className="pt-5 pl-10 sm:pl-14 pr-4 text-gray-400 text-base sm:text-lg leading-relaxed max-w-2xl">
                        {stage.description}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

import { motion } from 'framer-motion'

const items = [
  'UX/UI DESIGN',
  'MOTION SYSTEMS',
  'REACT.JS',
  'TAILWIND CSS',
  '3D INTERACTIONS',
  'BRAND IDENTITY',
  'DESIGN ENGINEERING',
]

export default function SlidingMarquee() {
  return (
    <div className="relative w-full overflow-hidden border-y border-white/10 bg-[#14181f]/50 py-5 select-none">
      <motion.div
        animate={{ x: ['0%', '-50%'] }}
        transition={{
          repeat: Infinity,
          duration: 22,
          ease: 'linear',
        }}
        className="flex w-max items-center gap-10 whitespace-nowrap"
      >
        {[...items, ...items].map((item, idx) => (
          <div key={`${item}-${idx}`} className="flex items-center gap-10">
            <span className="font-display text-sm sm:text-base font-semibold uppercase tracking-widest text-gray-300">
              {item}
            </span>
            <span className="w-2 h-2 rounded-full bg-[#00df8f] shadow-[0_0_8px_#00df8f]" />
          </div>
        ))}
      </motion.div>
    </div>
  )
}

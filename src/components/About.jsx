import { motion } from 'framer-motion'

const skills = [
  'UI/UX Design',
  'Figma',
  'React.js',
  'Framer Motion',
  'Tailwind CSS',
  'Design Systems',
  '3D Prototyping',
  'TypeScript',
  'Brand Identity',
  'Micro-Interactions',
  'WebGL / Shaders',
  'User Research',
]

export default function About() {
  return (
    <section id="about" className="relative py-32 px-6 md:px-10 max-w-7xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        {/* Left Column */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="inline-block text-xs font-semibold uppercase tracking-widest text-[#00df8f] mb-4">
            // About Me
          </span>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold tracking-tighter leading-[0.95] text-white mb-8">
            DESIGNING WITH <br className="hidden sm:block" />
            PURPOSE<span className="text-[#00df8f]">.</span>
          </h2>

          <div className="space-y-5 text-gray-400 text-base sm:text-lg leading-relaxed mb-12">
            <p>
              With a multidisciplinary background bridging visual architecture,
              motion choreography, and front-end engineering, I build digital
              ecosystems that feel effortless yet unforgettable.
            </p>
            <p>
              Every pixel, easing curve, and typographic hierarchy is deliberate—
              transforming complex product workflows into tactile, intuitive
              experiences that command attention and drive measurable growth.
            </p>
          </div>

          {/* Stats Row */}
          <div className="grid grid-cols-2 max-w-md pt-6 border-t border-white/10">
            <div className="pr-6 border-r border-white/10">
              <p className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white">
                20<span className="text-[#00df8f]">+</span>
              </p>
              <p className="text-xs uppercase tracking-widest text-gray-400 mt-1.5">
                Awards
              </p>
            </div>
            <div className="pl-6">
              <p className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white">
                100<span className="text-[#00df8f]">%</span>
              </p>
              <p className="text-xs uppercase tracking-widest text-gray-400 mt-1.5">
                Commitment
              </p>
            </div>
          </div>
        </motion.div>

        {/* Right Column: My Toolkit */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.7, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="rounded-3xl bg-white/5 backdrop-blur-md border border-white/10 p-8 sm:p-10 shadow-[0_20px_60px_rgba(0,0,0,0.4)]"
        >
          <div className="flex items-center justify-between mb-8">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-[#00df8f]">
                Capabilities
              </p>
              <h3 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-white mt-1">
                My Toolkit
              </h3>
            </div>
            <span className="w-3 h-3 rounded-full bg-[#00df8f] shadow-[0_0_12px_#00df8f]" />
          </div>

          <div className="flex flex-wrap gap-3">
            {skills.map((skill, index) => (
              <motion.span
                key={skill}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-100px' }}
                transition={{ delay: index * 0.06, duration: 0.5 }}
                className="px-4 py-2.5 rounded-full bg-[#14181f]/80 border border-white/10 text-sm font-medium text-gray-300 transition-all duration-300 hover:border-[#00df8f] hover:text-[#00df8f] hover:shadow-[0_0_15px_rgba(0,223,143,0.3)] cursor-default select-none"
              >
                {skill}
              </motion.span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}

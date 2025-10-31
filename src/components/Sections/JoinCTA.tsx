"use client"

import { motion } from 'framer-motion'

const JoinCTA = () => {
  return (
    <section className="relative py-24 bg-dark-900">
      <div className="max-w-5xl mx-auto px-6 text-center">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-3xl md:text-4xl font-extrabold tracking-tight text-white mb-6"
        >
          Ready to join the community?
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-white/70 mb-10"
        >
          Create your profile in under two minutes. It’s free.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col sm:flex-row justify-center gap-4"
        >
          <button className="px-10 py-4 bg-gradient-to-r from-primary-500 via-primary-600 to-primary-500 text-black font-bold tracking-wide">
            Join free
          </button>
          <button className="px-10 py-4 border border-white/30 text-white font-bold tracking-wide hover:border-white/60 transition-colors">
            Browse events
          </button>
        </motion.div>
      </div>
    </section>
  )
}

export default JoinCTA

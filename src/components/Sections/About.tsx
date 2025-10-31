"use client"

import { motion } from 'framer-motion'

const About = () => {
  return (
    <section className="relative py-24 bg-dark-900">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="text-3xl md:text-4xl font-extrabold tracking-tight mb-6"
        >
          <span className="text-white">Why join our </span>
          <span className="bg-gradient-to-r from-primary-400 via-primary-500 to-primary-600 bg-clip-text text-transparent">Thailand community</span>
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { title: 'Real connections', text: 'Meet travellers, locals, nomads and retirees who share your vibe.' },
            { title: 'Events every week', text: 'Small dinners, city walks, language exchanges, weekend getaways.' },
            { title: 'Local guidance', text: 'City guides and tips curated by verified locals and long-term expats.' },
          ].map((card, i) => (
            <motion.div
              key={card.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 * i }}
              className="border border-white/10 p-6 hover:border-white/20 transition-colors"
            >
              <h3 className="font-bold text-lg mb-2 text-white">{card.title}</h3>
              <p className="text-white/70 text-sm leading-relaxed">{card.text}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default About

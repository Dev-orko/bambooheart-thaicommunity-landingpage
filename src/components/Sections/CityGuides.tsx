"use client"

import { motion } from 'framer-motion'

const cities = [
  { name: 'Bangkok', desc: 'Street food, rooftop views, hidden sois', img: 'https://images.unsplash.com/photo-1518546305927-5a555bb7020d?q=80&w=1887' },
  { name: 'Chiang Mai', desc: 'Temples, coffee, mountains and markets', img: 'https://images.unsplash.com/photo-1583511655847-cfc3dc8efe1b?q=80&w=1936' },
  { name: 'Phuket', desc: 'Beaches, island hopping, sunsets', img: 'https://images.unsplash.com/photo-1558981806-ec527fa84c39?q=80&w=1887' },
]

const CityGuides = () => {
  return (
    <section className="relative py-24 bg-dark-900">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="flex items-end justify-between mb-8">
          <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-white">City guides</h2>
          <a href="#" className="text-sm font-semibold bg-gradient-to-r from-primary-400 to-primary-600 bg-clip-text text-transparent">View all</a>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {cities.map((c, i) => (
            <motion.a
              key={c.name}
              href="#"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group relative h-64 overflow-hidden border border-white/10"
            >
              <img src={c.img} alt={c.name} className="absolute inset-0 w-full h-full object-cover opacity-70 group-hover:opacity-90 transition-opacity" />
              <div className="absolute inset-0 bg-black/40" />
              <div className="absolute bottom-0 left-0 right-0 p-5">
                <div className="inline-block px-3 py-1 text-xs font-bold tracking-wide bg-gradient-to-r from-primary-500 to-primary-600 text-black">GUIDE</div>
                <h3 className="mt-3 text-xl font-bold text-white">{c.name}</h3>
                <p className="text-white/70 text-sm">{c.desc}</p>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  )
}

export default CityGuides

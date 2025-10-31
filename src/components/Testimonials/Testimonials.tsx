'use client'

import React from 'react'
import { motion } from 'framer-motion'
import { HiStar } from 'react-icons/hi'

const testimonials = [
  {
    id: 1,
    name: 'Emma Thompson',
    role: 'Digital Nomad',
    content: 'Thai Circle transformed my experience in Bangkok. I went from eating alone to having dinner with amazing friends every night. The community is genuine and welcoming!',
    rating: 5,
    image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200',
  },
  {
    id: 2,
    name: 'Michael Chen',
    role: 'Software Engineer',
    content: 'Best decision ever! Met incredible people through weekend events. The platform makes it so easy to connect with like-minded travelers and locals.',
    rating: 5,
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200',
  },
  {
    id: 3,
    name: 'Sophie Martinez',
    role: 'Travel Blogger',
    content: 'Finally, a community platform that actually works! Made lifelong friends and discovered hidden gems in Thailand I never would have found alone.',
    rating: 5,
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200',
  },
  {
    id: 4,
    name: 'Lucas Meyer',
    role: 'Entrepreneur',
    content: 'The events are top-notch and the people are inspiring. I found business partners and friends for life. Highly recommend Bambooheart!',
    rating: 5,
    image: 'https://images.unsplash.com/photo-1511367461989-f85a21fda167?w=200',
  },
  {
    id: 5,
    name: 'Ava Singh',
    role: 'Student',
    content: 'I was nervous moving to Thailand, but Bambooheart made it easy to find my tribe. The guides and tips are super helpful!',
    rating: 5,
    image: 'https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?w=200',
  },
  {
    id: 6,
    name: 'Noah Kim',
    role: 'Remote Worker',
    content: 'The chat support is amazing and the platform feels premium. I love the gold accents and the community vibe!',
    rating: 5,
    image: 'https://images.unsplash.com/photo-1465101046530-73398c7f28ca?w=200',
  },
  {
    id: 7,
    name: 'Isabella Rossi',
    role: 'Photographer',
    content: 'Bambooheart helped me discover the best spots in Bangkok. The testimonials are real and the people are wonderful!',
    rating: 5,
    image: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=200',
  },
  {
    id: 8,
    name: 'David Lee',
    role: 'Expat',
    content: 'I never felt alone thanks to this community. The events, guides, and support are unmatched. Bambooheart is a lifesaver!',
    rating: 5,
    image: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=200',
  },
]

const Testimonials: React.FC = () => {
  // Carousel logic
  const [current, setCurrent] = React.useState(0);
  const visibleCount = 2;
  const total = testimonials.length;
  const next = () => setCurrent((c) => (c + visibleCount) % total);
  const prev = () => setCurrent((c) => (c - visibleCount + total) % total);

  // Get visible testimonials
  const visibleTestimonials = testimonials.slice(current, current + visibleCount);
  if (visibleTestimonials.length < visibleCount) {
    visibleTestimonials.push(...testimonials.slice(0, visibleCount - visibleTestimonials.length));
  }

  return (
    <section className="relative py-24 overflow-hidden bg-dark-900">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-white/70 font-semibold mb-4 text-sm uppercase tracking-wider"
          >
            Testimonials
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-bold text-white mb-6"
          >
            Loved by{' '}
            <span className="bg-gradient-to-r from-primary-400 via-primary-500 to-primary-600 bg-clip-text text-transparent">
              Thousands
            </span>
          </motion.h2>
        </motion.div>

        {/* Carousel system */}
        <div className="flex items-center justify-center gap-4">
          <button
            onClick={prev}
            className="p-2 rounded-full bg-dark-700 border border-white/10 text-white hover:bg-dark-600 transition"
            aria-label="Previous"
          >
            &#8592;
          </button>
          <div className="flex gap-8 w-full max-w-2xl">
            {visibleTestimonials.map((testimonial, index) => (
              <motion.div
                key={testimonial.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                whileHover={{ y: -8 }}
                className="bg-dark-800 p-8 border border-white/10 rounded-xl transition-all duration-500 w-full"
              >
                {/* Stars */}
                <div className="flex space-x-1 mb-6">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <HiStar key={i} className="w-5 h-5 text-primary-400 fill-current" />
                  ))}
                </div>

                {/* Content */}
                <p className="text-white/80 leading-relaxed mb-6">
                  "{testimonial.content}"
                </p>

                {/* Author */}
                <div className="flex items-center space-x-4">
                  <div
                    className="w-12 h-12 bg-cover bg-center rounded-full border border-white/20"
                    style={{ backgroundImage: `url(${testimonial.image})` }}
                  />
                  <div>
                    <h4 className="font-bold text-white">{testimonial.name}</h4>
                    <p className="text-sm text-white/70">{testimonial.role}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
          <button
            onClick={next}
            className="p-2 rounded-full bg-dark-700 border border-white/10 text-white hover:bg-dark-600 transition"
            aria-label="Next"
          >
            &#8594;
          </button>
        </div>

        {/* Dots navigation */}
        <div className="flex justify-center mt-6 gap-2">
          {Array.from({ length: Math.ceil(total / visibleCount) }).map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrent(i * visibleCount)}
              className={`w-3 h-3 rounded-full ${current === i * visibleCount ? 'bg-primary-400' : 'bg-white/20'} transition`}
              aria-label={`Go to testimonials group ${i + 1}`}
            />
          ))}
        </div>

        {/* Trust Badges */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-20 text-center"
        >
          <p className="text-white/70 mb-6 font-medium">Trusted by travelers worldwide</p>
          <div className="flex flex-wrap items-center justify-center gap-8">
            {['🛡️ Verified', '⭐ 4.9/5 Rating', '🔒 Secure', '💬 24/7 Support'].map((badge, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.5 + i * 0.1 }}
                className="px-6 py-3 border border-white/10 text-white/80 font-medium"
              >
                {badge}
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Testimonials

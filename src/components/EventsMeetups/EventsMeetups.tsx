'use client'

import React from 'react'
import { motion } from 'framer-motion'
import { HiCalendar, HiLocationMarker, HiUsers, HiArrowRight } from 'react-icons/hi'

const events = [
  {
    id: 1,
    title: 'Bangkok Sunset Rooftop Social',
    date: 'Nov 5, 2025',
    time: '6:00 PM',
    location: 'Vertigo, Banyan Tree',
    attendees: 24,
    capacity: 30,
    image: 'https://images.unsplash.com/photo-1514933651103-005eec06c04b?w=800',
    category: 'Networking',
  },
  {
    id: 2,
    title: 'Chiang Mai Temple Tour & Brunch',
    date: 'Nov 7, 2025',
    time: '9:00 AM',
    location: 'Wat Phra That Doi Suthep',
    attendees: 16,
    capacity: 20,
    image: 'https://images.unsplash.com/photo-1563492065599-3520f775eeed?w=800',
    category: 'Culture',
  },
  {
    id: 3,
    title: 'Phuket Beach Volleyball',
    date: 'Nov 8, 2025',
    time: '4:00 PM',
    location: 'Patong Beach',
    attendees: 18,
    capacity: 24,
    image: 'https://images.unsplash.com/photo-1505142468610-359e7d316be0?w=800',
    category: 'Sports',
  },
]

const EventsMeetups: React.FC = () => {
  return (
    <section className="relative py-24 bg-dark-900">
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
            Upcoming Events
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-bold text-white mb-6"
          >
            Join Our{' '}
            <span className="bg-gradient-to-r from-primary-400 via-primary-500 to-primary-600 bg-clip-text text-transparent">
              Next Adventure
            </span>
          </motion.h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {events.map((event, index) => (
            <motion.div
              key={event.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -8 }}
              className="group relative bg-dark-800 overflow-hidden shadow-soft hover:shadow-soft-lg transition-all duration-500 cursor-pointer border border-white/10"
            >
              {/* Image */}
              <div className="relative h-56 overflow-hidden">
                <div 
                  className="absolute inset-0 bg-cover bg-center group-hover:scale-110 transition-transform duration-700"
                  style={{ backgroundImage: `url(${event.image})` }}
                />
                <div className="absolute inset-0 bg-black/50" />
                
                {/* Category Badge */}
                <div className="absolute top-4 left-4">
                  <span className="px-3 py-1 bg-dark-900/90 backdrop-blur-sm text-xs font-semibold text-white border border-white/10">
                    {event.category}
                  </span>
                </div>

                {/* Capacity */}
                <div className="absolute top-4 right-4 flex items-center space-x-1 bg-dark-900/90 backdrop-blur-sm px-3 py-1 border border-white/10">
                  <HiUsers className="w-4 h-4 text-primary-500" />
                  <span className="text-xs font-semibold text-white">
                    {event.attendees}/{event.capacity}
                  </span>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="text-xl font-bold text-white mb-3 group-hover:text-primary-400 transition-colors">
                  {event.title}
                </h3>

                <div className="space-y-2 mb-6">
                  <div className="flex items-center text-white/70 text-sm">
                    <HiCalendar className="w-4 h-4 mr-2 text-primary-500" />
                    {event.date} at {event.time}
                  </div>
                  <div className="flex items-center text-white/70 text-sm">
                    <HiLocationMarker className="w-4 h-4 mr-2 text-primary-500" />
                    {event.location}
                  </div>
                </div>

                <button className="w-full px-6 py-3 bg-gradient-to-r from-primary-500 to-primary-600 text-black font-semibold hover:brightness-110 transition-all duration-300 flex items-center justify-center space-x-2 group/btn">
                  <span>Join Event</span>
                  <HiArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* View All Button */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mt-16"
        >
          <button className="px-8 py-4 border border-white/30 text-white font-bold text-lg hover:border-white/60 transition-colors duration-300">
            View All Events
          </button>
        </motion.div>
      </div>
    </section>
  )
}

export default EventsMeetups

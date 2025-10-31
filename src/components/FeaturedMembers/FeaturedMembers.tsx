'use client'

import React from 'react'
import { motion } from 'framer-motion'
import Image from 'next/image'
import { HiCheckBadge } from 'react-icons/hi2'

const members = [
  {
    id: 1,
    name: 'Shaneef Thuis',
    title: 'Travel content creator',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400',
    verified: true,
  },
  {
    id: 2,
    name: 'Prima Omsless',
    title: 'Digital nomad & blogger',
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400',
    verified: true,
  },
  {
    id: 3,
    name: 'Thris Oresville',
    title: 'Professional photographer',
    image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400',
    verified: true,
  },
  {
    id: 4,
    name: 'Promeo by Unnest',
    title: 'Community advocate',
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400',
    verified: true,
  },
  {
    id: 5,
    name: 'Ananya W.',
    title: 'Bangkok local guide',
    image: 'https://images.unsplash.com/photo-1531123897727-8f129e1688ce?w=400',
    verified: true,
  },
  {
    id: 6,
    name: 'Daniel Kim',
    title: 'Product designer & nomad',
    image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=400',
    verified: true,
  },
  {
    id: 7,
    name: 'Nadia Rossi',
    title: 'Food & culture writer',
    image: 'https://images.unsplash.com/photo-1547425260-76bcadfb4f2c?w=400',
    verified: true,
  },
  {
    id: 8,
    name: 'Somchai T.',
    title: 'Photography walks host',
    image: 'https://images.unsplash.com/photo-1599566150163-29194dcaad36?w=400',
    verified: true,
  },
]

const FeaturedMembers: React.FC = () => {
  return (
    <section className="relative py-24 overflow-hidden bg-white">
      <div className="container-custom relative z-10">
        {/* Premium section header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-20"
        >
          <div className="flex items-center justify-center mb-4">
            <div className="h-px w-12 bg-gray-200" />
            <span className="px-4 text-gray-600 font-bold text-sm uppercase tracking-wider">Featured Members</span>
            <div className="h-px w-12 bg-gray-200" />
          </div>
          
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-6 text-center"
          >
            Meet Our{' '}
            <span className="bg-gradient-to-r from-primary-400 via-primary-500 to-primary-600 bg-clip-text text-transparent">
              Amazing Community
            </span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto text-center leading-relaxed"
          >
            Connect with verified travelers, locals, and expats creating authentic experiences across Thailand. 
            <span className="block mt-2 text-base text-gray-500">Every profile is manually verified for your safety</span>
          </motion.p>
        </motion.div>

        {/* Simple filter chips (visual only) */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
          {['All', 'Travellers', 'Locals', 'Nomads', 'Retirees'].map((chip) => (
            <button key={chip} className="px-3 py-1.5 text-sm font-semibold border border-gray-200 text-gray-700 hover:border-gray-300">
              {chip}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {members.map((member, index) => (
            <motion.div
              key={member.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -12 }}
              className="group relative bg-white overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 cursor-pointer border border-gray-100"
            >
              {/* Premium Image Container */}
              <div className="relative h-80 overflow-hidden">
                <Image
                  src={member.image}
                  alt={member.name}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-black/30" />
                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                
                {/* Premium Verified Badge */}
                {member.verified && (
                  <div className="absolute top-4 right-4 flex items-center gap-2 bg-white/95 backdrop-blur-sm px-3 py-2 shadow-xl border border-white">
                    <HiCheckBadge className="w-5 h-5 text-primary-600" />
                    <span className="text-xs font-bold text-gray-900">VERIFIED</span>
                  </div>
                )}
                
                {/* Status indicator */}
                <div className="absolute top-4 left-4 flex items-center gap-2 bg-primary-600/90 backdrop-blur-sm px-3 py-1.5 text-black text-xs font-bold shadow-lg">
                  <span className="w-1.5 h-1.5 bg-black animate-pulse" />
                  ONLINE
                </div>
              </div>

              {/* Enhanced Content */}
              <div className="p-6 bg-white">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-1 group-hover:text-primary-600 transition-colors">
                      {member.name}
                    </h3>
                    <p className="text-gray-600 text-sm">{member.title}</p>
                  </div>
                  <div className="flex items-center gap-1 text-primary-500">
                    <span className="text-sm font-bold">4.9</span>
                    <svg className="w-4 h-4 fill-current" viewBox="0 0 20 20">
                      <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z"/>
                    </svg>
                  </div>
                </div>
                
                {/* Mini stats */}
                <div className="flex items-center gap-4 text-xs text-gray-500 border-t border-gray-200 pt-3">
                  <span>👥 328 Friends</span>
                  <span>📅 45 Events</span>
                </div>
              </div>

              {/* Premium Hover Overlay */}
              <div className="absolute inset-0 bg-black/70 ring-1 ring-primary-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end p-8">
                <div className="text-white transform translate-y-6 group-hover:translate-y-0 transition-transform duration-500 w-full">
                  <h3 className="text-2xl font-bold mb-2">{member.name}</h3>
                  <p className="text-white/90 mb-2 text-sm">{member.title}</p>
                  <p className="text-white/80 text-sm mb-6">
                    "Love connecting with travelers! Join me for coffee."
                  </p>
                  <div className="flex gap-3">
                    <button className="flex-1 px-6 py-3 bg-gradient-to-r from-primary-500 to-primary-600 text-black font-bold hover:brightness-110 transition-colors shadow-xl">
                      View Profile
                    </button>
                    <button className="px-6 py-3 bg-transparent text-white font-semibold hover:bg-white/10 transition-colors border border-white/30">
                      Message
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mt-16"
        >
          <button className="px-8 py-4 bg-gradient-to-r from-primary-500 to-primary-600 text-black font-bold text-lg shadow-lg hover:brightness-110 transition-all duration-300">
            Explore All Members
          </button>
        </motion.div>
      </div>
    </section>
  )
}

export default FeaturedMembers

'use client'

import React from 'react'
import { motion } from 'framer-motion'
import { HiShieldCheck, HiUserGroup, HiChatAlt2, HiSparkles } from 'react-icons/hi'

const features = [
  {
    icon: HiShieldCheck,
    title: 'Verified Members',
    description: 'Every profile is verified for authenticity and safety',
    gradient: 'from-green-500 to-emerald-600',
  },
  {
    icon: HiUserGroup,
    title: 'Diverse Community',
    description: '2,500+ travelers, locals, and expats from 50+ countries',
    gradient: 'from-blue-500 to-cyan-600',
  },
  {
    icon: HiChatAlt2,
    title: 'Real Connections',
    description: 'Build meaningful friendships through events and meetups',
    gradient: 'from-purple-500 to-pink-600',
  },
  {
    icon: HiSparkles,
    title: 'Premium Experience',
    description: 'Curated events and exclusive community features',
    gradient: 'from-orange-500 to-red-600',
  },
]

const TrustCards: React.FC = () => {
  return (
    <section className="relative py-24 overflow-hidden bg-gradient-to-b from-gray-50 to-white">
      {/* Background Decoration */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-0 left-1/4 w-[42rem] h-40 bg-primary-200 mix-blend-multiply filter blur-3xl opacity-20 animate-pulse-slow"></div>
        <div className="absolute bottom-0 right-1/4 w-[36rem] h-32 bg-accent-purple/20 mix-blend-multiply filter blur-3xl opacity-20 animate-pulse-slow" style={{ animationDelay: '2s' }}></div>
      </div>

      <div className="container-custom relative z-10">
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
            className="text-primary-600 font-semibold mb-4 text-sm uppercase tracking-wider"
          >
            Why Choose Us
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-bold text-gray-900 mb-6"
          >
            Everything You Need to{' '}
            <span className="bg-gradient-to-r from-primary-500 to-accent-pink bg-clip-text text-transparent">
              Connect
            </span>
          </motion.h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -8 }}
              className="relative group"
            >
              <div className="relative bg-white p-8 shadow-soft hover:shadow-soft-lg transition-all duration-500 h-full">
                {/* Icon */}
                <div className={`inline-flex items-center justify-center w-14 h-14 bg-gradient-to-br ${feature.gradient} mb-6 shadow-lg group-hover:scale-110 transition-transform duration-500`}>
                  <feature.icon className="w-7 h-7 text-white" />
                </div>

                {/* Content */}
                <h3 className="text-xl font-bold text-gray-900 mb-3">
                  {feature.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {feature.description}
                </p>

                {/* Hover Effect */}
                <div className={`absolute inset-0 bg-gradient-to-br ${feature.gradient} opacity-0 group-hover:opacity-5 transition-opacity duration-500`}></div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-8"
        >
          {[
            { value: '98%', label: 'Satisfaction Rate' },
            { value: '24/7', label: 'Community Support' },
            { value: '150+', label: 'Weekly Events' },
            { value: '50+', label: 'Countries' },
          ].map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5 + index * 0.1 }}
              className="text-center"
            >
              <div className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-primary-500 to-accent-pink bg-clip-text text-transparent mb-2">
                {stat.value}
              </div>
              <div className="text-gray-600 font-medium">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

export default TrustCards

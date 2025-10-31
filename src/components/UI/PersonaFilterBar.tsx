"use client"

import React from 'react'
import { motion } from 'framer-motion'
import { HiUser, HiHome, HiBriefcase, HiSparkles, HiUserGroup } from 'react-icons/hi'

const personas = [
  { id: 'travellers', label: 'Travellers', icon: HiUser },
  { id: 'locals', label: 'Locals', icon: HiHome },
  { id: 'nomads', label: 'Digital Nomads', icon: HiBriefcase },
  { id: 'retirees', label: 'Retirees', icon: HiSparkles },
  { id: 'events', label: 'Friendship & Events', icon: HiUserGroup },
]

interface Props {
  active?: string
  onSelect?: (id: string) => void
}

const PersonaFilterBar: React.FC<Props> = ({ active = 'travellers', onSelect }) => {
  return (
    <div className="container-custom">
      <div className="w-full overflow-x-auto no-scrollbar">
        <div className="min-w-max grid grid-flow-col auto-cols-max gap-2 py-3 border-y border-white/10">
          {personas.map((p, idx) => (
            <motion.button
              key={p.id}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.05 }}
              onClick={() => onSelect?.(p.id)}
              className={`px-4 py-2 flex items-center gap-2 text-sm font-medium transition-colors ${
                active === p.id
                  ? 'bg-gradient-to-r from-primary-500 to-primary-600 text-black'
                  : 'bg-dark-800 text-white/80 hover:text-white'
              } border border-white/10`}
            >
              <p.icon className="w-4 h-4" />
              <span>{p.label}</span>
            </motion.button>
          ))}
        </div>
      </div>
    </div>
  )
}

export default PersonaFilterBar

'use client'

import React from 'react'
import { motion } from 'framer-motion'
import Card from '@/components/UI/Card'
import Badge from '@/components/UI/Badge'
import Button from '@/components/UI/Button'
import { HiLocationMarker, HiGlobeAlt } from 'react-icons/hi'

const personas = [
  {
    id: 1,
    name: 'Sarah Chen',
    age: 28,
    avatar: '👩‍💼',
    location: 'Bangkok',
    languages: ['English', 'Mandarin'],
    interests: ['Coffee Culture', 'Thai Cooking', 'Temples'],
    persona: 'Digital Nomad',
    bio: 'Software engineer exploring Bangkok. Love finding hidden cafes!',
    verified: true,
  },
  {
    id: 2,
    name: 'Somchai Wattana',
    age: 35,
    avatar: '👨‍🍳',
    location: 'Chiang Mai',
    languages: ['Thai', 'English'],
    interests: ['Street Food', 'Mountain Hiking', 'Photography'],
    persona: 'Local',
    bio: 'Born and raised in Chiang Mai. Happy to show you around!',
    verified: true,
  },
  {
    id: 3,
    name: 'Maria Santos',
    age: 42,
    avatar: '👩‍🏫',
    location: 'Phuket',
    languages: ['English', 'Spanish'],
    interests: ['Beach Yoga', 'Island Tours', 'Thai Massage'],
    persona: 'Traveller',
    bio: 'Teacher on sabbatical. Exploring island life in Thailand.',
    verified: true,
  },
  {
    id: 4,
    name: 'John Williams',
    age: 62,
    avatar: '👨‍🦳',
    location: 'Hua Hin',
    languages: ['English', 'Basic Thai'],
    interests: ['Golf', 'Thai Culture', 'Cooking Classes'],
    persona: 'Retiree',
    bio: 'Retired and loving life by the beach. Always up for golf!',
    verified: true,
  },
]

const PersonaPreview: React.FC = () => {
  return (
    <section className="section-spacing container-padding bg-temple-ivory">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-display font-bold text-gulf-blue mb-4">
            Meet Your Thai Circle
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Real people waiting to connect with you
          </p>
        </motion.div>

        {/* Desktop Grid */}
        <div className="hidden md:grid grid-cols-2 lg:grid-cols-4 gap-6">
          {personas.map((person, index) => (
            <PersonaCard key={person.id} person={person} index={index} />
          ))}
        </div>

        {/* Mobile Horizontal Scroll */}
        <div className="md:hidden overflow-x-auto pb-4 -mx-5 px-5 hide-scrollbar">
          <div className="flex space-x-4 min-w-max">
            {personas.map((person, index) => (
              <div key={person.id} className="w-72">
                <PersonaCard person={person} index={index} />
              </div>
            ))}
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <Button variant="primary" size="lg">
            Explore More Profiles
          </Button>
        </motion.div>
      </div>

      <style jsx>{`
        .hide-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .hide-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
    </section>
  )
}

interface PersonaCardProps {
  person: typeof personas[0]
  index: number
}

const PersonaCard: React.FC<PersonaCardProps> = ({ person, index }) => {
  return (
    <Card hover className="p-6 h-full">
      <div className="flex flex-col h-full">
        {/* Avatar & Badge */}
        <div className="flex items-start justify-between mb-4">
          <div className="relative">
            <div className="text-6xl">{person.avatar}</div>
            {person.verified && (
              <div className="absolute -bottom-1 -right-1 bg-jungle-sage rounded-full p-1">
                <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                </svg>
              </div>
            )}
          </div>
          <Badge variant="info">{person.persona}</Badge>
        </div>

        {/* Name & Age */}
        <h3 className="text-xl font-display font-semibold text-gray-900 mb-2">
          {person.name}, {person.age}
        </h3>

        {/* Location */}
        <div className="flex items-center text-gray-600 text-sm mb-3">
          <HiLocationMarker className="w-4 h-4 mr-1 text-coral-dawn" />
          {person.location}
        </div>

        {/* Languages */}
        <div className="flex items-center text-gray-600 text-sm mb-4">
          <HiGlobeAlt className="w-4 h-4 mr-1 text-gulf-blue" />
          {person.languages.join(', ')}
        </div>

        {/* Bio */}
        <p className="text-gray-600 text-sm mb-4 flex-grow">
          {person.bio}
        </p>

        {/* Interests */}
        <div className="flex flex-wrap gap-2 mb-4">
          {person.interests.slice(0, 3).map((interest, i) => (
            <span key={i} className="px-2 py-1 bg-temple-ivory rounded-full text-xs text-gray-700">
              {interest}
            </span>
          ))}
        </div>

        {/* CTA */}
        <Button variant="primary" size="sm" className="w-full">
          Say Sawasdee 👋
        </Button>
      </div>
    </Card>
  )
}

export default PersonaPreview

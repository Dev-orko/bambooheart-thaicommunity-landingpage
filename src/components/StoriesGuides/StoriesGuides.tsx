'use client'

import React from 'react'
import { motion } from 'framer-motion'
import Card from '@/components/UI/Card'
import Button from '@/components/UI/Button'
import Image from 'next/image'

const stories = [
  {
    id: 1,
    title: 'Finding Community in Bangkok',
    excerpt: 'How a solo traveller found lifelong friends through Thai Circle',
    image: 'https://images.unsplash.com/photo-1563492065599-3520f775eeed?w=800',
    category: 'Traveller Stories',
    readTime: '5 min read',
  },
  {
    id: 2,
    title: 'Local\'s Guide to Chiang Mai',
    excerpt: 'Hidden gems only locals know about in Thailand\'s cultural heart',
    image: 'https://images.unsplash.com/photo-1598965675045-623b29a2b3c6?w=800',
    category: 'Travel Guides',
    readTime: '8 min read',
  },
]

const StoriesGuides: React.FC = () => {
  return (
    <section className="section-spacing container-padding bg-white">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-display font-bold text-gulf-blue mb-4">
            Stories & Guides
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Learn from our community's experiences
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {stories.map((story, index) => (
            <Card key={story.id} hover className="overflow-hidden">
              <div className="relative h-64">
                <Image
                  src={story.image}
                  alt={story.title}
                  fill
                  className="object-cover"
                />
                <div className="absolute top-4 left-4">
                  <span className="bg-white px-3 py-1 rounded-full text-xs font-medium text-gulf-blue">
                    {story.category}
                  </span>
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-2xl font-display font-semibold text-gray-900 mb-3">
                  {story.title}
                </h3>
                <p className="text-gray-600 mb-4">
                  {story.excerpt}
                </p>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-500">{story.readTime}</span>
                  <button className="text-coral-dawn font-medium hover:text-chiang-mai-clay transition-smooth">
                    Read More →
                  </button>
                </div>
              </div>
            </Card>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <Button variant="secondary" size="lg">
            Explore All Stories
          </Button>
        </motion.div>
      </div>
    </section>
  )
}

export default StoriesGuides

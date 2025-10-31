'use client'

import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { HiChatAlt2, HiX } from 'react-icons/hi'

const ChatLauncher: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false)
  const [unreadCount] = useState(3)

  return (
    <>
      {/* Chat Button */}
      <motion.button
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-6 right-6 z-50 bg-gradient-to-r from-primary-500 to-primary-600 text-black p-4 shadow-lg transition-all"
        aria-label="Open chat"
      >
        <HiChatAlt2 className="w-7 h-7" />
        
        {/* Unread Badge */}
        {unreadCount > 0 && !isOpen && (
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            className="absolute -top-1 -right-1 bg-dark-900 text-white text-xs font-bold rounded-full w-6 h-6 border border-white/20 flex items-center justify-center"
          >
            {unreadCount}
          </motion.div>
        )}
      </motion.button>

      {/* Chat Panel */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="fixed bottom-24 right-6 z-50 w-80 md:w-96 bg-dark-900 border border-white/10 overflow-hidden"
          >
            {/* Header */}
            <div className="bg-dark-800 text-white p-4 flex items-center justify-between border-b border-white/10">
              <div>
                <h3 className="font-display font-semibold text-lg">Messages</h3>
                <p className="text-sm text-white/70">{unreadCount} new messages</p>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="hover:bg-white/10 p-2 transition-all"
                aria-label="Close chat"
              >
                <HiX className="w-5 h-5" />
              </button>
            </div>

            {/* Chat Preview List */}
            <div className="max-h-96 overflow-y-auto">
              {/* Sample Chat Items */}
              <ChatItem
                avatar="👩‍💼"
                name="Sarah Chen"
                message="Hey! Would you like to join us for coffee tomorrow?"
                time="5m ago"
                unread={true}
              />
              <ChatItem
                avatar="👨‍🍳"
                name="Somchai Wattana"
                message="Thanks for joining the cooking class! 🍜"
                time="1h ago"
                unread={true}
              />
              <ChatItem
                avatar="👩‍🏫"
                name="Maria Santos"
                message="The beach volleyball was amazing!"
                time="2h ago"
                unread={true}
              />
              <ChatItem
                avatar="👨‍🦳"
                name="John Williams"
                message="Let's plan that golf game soon"
                time="1d ago"
                unread={false}
              />
            </div>

            {/* Footer */}
            <div className="border-t border-white/10 p-4">
              <button className="w-full bg-gradient-to-r from-primary-500 to-primary-600 text-black font-bold py-2 transition-all">
                View All Messages
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

interface ChatItemProps {
  avatar: string
  name: string
  message: string
  time: string
  unread: boolean
}

const ChatItem: React.FC<ChatItemProps> = ({ avatar, name, message, time, unread }) => {
  return (
    <button className="w-full p-4 hover:bg-white/5 transition-all text-left border-b border-white/10">
      <div className="flex items-start space-x-3">
        <div className="text-3xl flex-shrink-0">{avatar}</div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between mb-1">
            <h4 className="font-semibold text-white truncate">{name}</h4>
            <span className="text-xs text-white/60 flex-shrink-0 ml-2">{time}</span>
          </div>
          <p className={`text-sm truncate ${unread ? 'font-medium text-white' : 'text-white/70'}`}>
            {message}
          </p>
        </div>
        {unread && (
          <div className="w-2 h-2 bg-primary-500 flex-shrink-0 mt-2" />
        )}
      </div>
    </button>
  )
}

export default ChatLauncher

import React, { useState, useEffect } from 'react'
import { MessageCircle, X } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'

const WhatsAppButton = () => {
  const [isVisible, setIsVisible] = useState(false)
  const [showTooltip, setShowTooltip] = useState(false)

  useEffect(() => {
    // Show button after scrolling down a bit
    const handleScroll = () => {
      setIsVisible(window.scrollY > 300)
    }
    window.addEventListener('scroll', handleScroll)
    
    // Show tooltip after 3 seconds
    const timer = setTimeout(() => {
      setShowTooltip(true)
      // Hide tooltip after 5 seconds
      setTimeout(() => setShowTooltip(false), 5000)
    }, 3000)

    return () => {
      window.removeEventListener('scroll', handleScroll)
      clearTimeout(timer)
    }
  }, [])

  const whatsappNumber = '919535760145' // EzyPath contact number
  const message = encodeURIComponent('Hi EzyPath, I\'m interested in smart home automation. Can you help me?')
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${message}`

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0, opacity: 0 }}
          className="fixed bottom-6 right-6 z-50"
        >
          {/* Tooltip */}
          <AnimatePresence>
            {showTooltip && (
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                className="absolute bottom-20 right-0 bg-white rounded-lg shadow-2xl p-4 w-64 border border-gray-200"
              >
                <button
                  onClick={() => setShowTooltip(false)}
                  className="absolute top-2 right-2 text-gray-400 hover:text-gray-600"
                >
                  <X size={16} />
                </button>
                <p className="text-sm text-gray-700 font-medium mb-2">
                  Need help? Chat with us!
                </p>
                <p className="text-xs text-gray-500">
                  Get instant answers to your smart home questions
                </p>
              </motion.div>
            )}
          </AnimatePresence>

          {/* WhatsApp Button */}
          <motion.a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            className="group relative flex items-center justify-center w-16 h-16 bg-green-500 rounded-full shadow-2xl hover:shadow-green-500/50 transition-all"
          >
            {/* Pulse animation */}
            <span className="absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75 animate-ping"></span>
            
            {/* Icon */}
            <MessageCircle className="relative text-white" size={32} />
            
            {/* Hover text */}
            <span className="absolute right-full mr-3 bg-green-500 text-white px-4 py-2 rounded-lg text-sm font-semibold whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity shadow-lg">
              Chat on WhatsApp
            </span>
          </motion.a>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

export default WhatsAppButton

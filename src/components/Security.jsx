import React from 'react'
import { motion } from 'framer-motion'
import { Camera, Lock, Bell, Eye, Shield, Smartphone } from 'lucide-react'

const Security = () => {
  const features = [
    {
      icon: Camera,
      title: '24/7 CCTV Setup',
      description: 'High-definition cameras with night vision and mobile access. Monitor your home from anywhere in the world.',
    },
    {
      icon: Lock,
      title: 'Smart Door Locks',
      description: 'Keyless entry with fingerprint, PIN, and mobile app access. Never worry about lost keys again.',
    },
    {
      icon: Bell,
      title: 'Video Doorbells',
      description: 'See and speak to visitors from your phone. Two-way audio and motion detection alerts.',
    },
    {
      icon: Eye,
      title: 'Motion Alerts',
      description: 'Instant notifications when motion is detected. AI-powered to reduce false alarms.',
    },
    {
      icon: Shield,
      title: 'Cloud Storage',
      description: 'Secure cloud backup of all recordings. Multiple storage plans available.',
    },
    {
      icon: Smartphone,
      title: 'Voice Integration',
      description: 'Control with Google/Alexa. "Alexa, show me the front door" - it\'s that simple.',
    },
  ]

  return (
    <section id="security" className="py-20 bg-gradient-to-b from-white to-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-poppins font-bold text-charcoal mb-4">
            Security & <span className="text-teal">Surveillance</span>
          </h2>
          <div className="w-24 h-1 bg-teal mx-auto mb-6"></div>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Your home, your eyes — wherever you are
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -5 }}
              className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all border border-gray-100"
            >
              <div className="w-16 h-16 bg-gradient-to-br from-teal to-blue-500 rounded-xl flex items-center justify-center mb-6">
                <feature.icon className="text-white" size={32} />
              </div>
              <h3 className="text-xl font-poppins font-semibold text-charcoal mb-3">
                {feature.title}
              </h3>
              <p className="text-gray-600 leading-relaxed">{feature.description}</p>
            </motion.div>
          ))}
        </div>

        {/* Feature Highlight */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-gradient-to-r from-charcoal to-gray-800 rounded-2xl overflow-hidden"
        >
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div className="p-12">
              <h3 className="text-3xl font-poppins font-bold text-white mb-6">
                Complete Peace of Mind
              </h3>
              <div className="space-y-4 text-gray-300">
                <div className="flex items-start space-x-3">
                  <div className="w-6 h-6 bg-teal rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <span className="text-white text-sm">✓</span>
                  </div>
                  <p>Live view from anywhere with mobile app</p>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-6 h-6 bg-teal rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <span className="text-white text-sm">✓</span>
                  </div>
                  <p>Instant alerts for any suspicious activity</p>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-6 h-6 bg-teal rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <span className="text-white text-sm">✓</span>
                  </div>
                  <p>Professional installation and setup</p>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-6 h-6 bg-teal rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <span className="text-white text-sm">✓</span>
                  </div>
                  <p>Integration with existing smart home systems</p>
                </div>
              </div>
              <a
                href="#contact"
                className="inline-block mt-8 bg-teal text-white px-8 py-3 rounded-full font-semibold hover:bg-teal/90 transition-all shadow-lg"
              >
                Secure Your Home Today
              </a>
            </div>
            <div className="relative h-full min-h-[400px] bg-gradient-to-br from-teal/20 to-blue-500/20 flex items-center justify-center">
              <div className="text-center p-8">
                <Shield size={120} className="text-teal/50 mx-auto mb-6" />
                <p className="text-white text-2xl font-poppins font-semibold">
                  24/7 Protection
                  <br />
                  <span className="text-teal">Always Watching</span>
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Security

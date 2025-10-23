import React from 'react'
import { motion } from 'framer-motion'
import { Globe, Box, Wrench, Shield, Mic, Award } from 'lucide-react'

const WhyChoose = () => {
  const reasons = [
    {
      icon: Globe,
      title: 'Locally Built, Globally Smart',
      description: 'Designed and assembled in India with international standards. Support local innovation while enjoying world-class technology.',
    },
    {
      icon: Box,
      title: '3D-Printed Enclosures',
      description: 'Custom-fit enclosures designed in-house for a cleaner, wire-free look that seamlessly integrates with your home aesthetics.',
    },
    {
      icon: Wrench,
      title: 'In-House Installation Team',
      description: 'Our trained technicians handle everything from planning to installation to maintenance. No third-party contractors.',
    },
    {
      icon: Shield,
      title: 'End-to-End Security',
      description: 'Complete integration of CCTV, sensors, and smart locks with mobile app control. Your security is our priority.',
    },
    {
      icon: Mic,
      title: 'Triple Control Modes',
      description: 'Voice, app, and manual control options. Use Alexa, Google Assistant, or traditional switches - you\'re always in control.',
    },
    {
      icon: Award,
      title: 'Certified & Trusted',
      description: 'Compatible with Alexa, Google Home, Tuya, and HomeKit. Backed by warranty and lifetime support.',
    },
  ]

  return (
    <section className="py-20 bg-gradient-to-b from-white to-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-poppins font-bold text-charcoal mb-4">
            Why Choose <span className="text-teal">EzyPath</span>
          </h2>
          <div className="w-24 h-1 bg-teal mx-auto mb-6"></div>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            What makes us different from the rest
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {reasons.map((reason, index) => (
            <motion.div
              key={reason.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ scale: 1.05 }}
              className="relative group"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-teal to-blue-500 rounded-2xl opacity-0 group-hover:opacity-10 transition-opacity"></div>
              <div className="relative bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all border border-gray-100 h-full">
                <div className="w-16 h-16 bg-gradient-to-br from-teal to-blue-500 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <reason.icon className="text-white" size={32} />
                </div>
                <h3 className="text-xl font-poppins font-semibold text-charcoal mb-3">
                  {reason.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">{reason.description}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Certifications */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 bg-gradient-to-r from-charcoal to-gray-800 rounded-2xl p-12"
        >
          <h3 className="text-3xl font-poppins font-bold text-white text-center mb-8">
            Compatible With Leading Platforms
          </h3>
          <div className="flex flex-wrap justify-center items-center gap-8">
            {['Alexa', 'Google Home', 'Tuya Smart', 'Apple HomeKit', 'IFTTT'].map((platform, index) => (
              <motion.div
                key={platform}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white/10 backdrop-blur-sm px-8 py-4 rounded-xl border border-white/20"
              >
                <span className="text-white font-semibold text-lg">{platform}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 text-center"
        >
          <h3 className="text-2xl font-poppins font-bold text-charcoal mb-4">
            Ready to Transform Your Home?
          </h3>
          <p className="text-gray-600 mb-8 max-w-2xl mx-auto">
            Join hundreds of satisfied homeowners across South India who have upgraded to smart living with EzyPath
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="#contact"
              className="bg-teal text-white px-8 py-3 rounded-full font-semibold hover:bg-teal/90 transition-all shadow-lg"
            >
              Schedule Free Demo
            </a>
            <a
              href="tel:+919535760145"
              className="bg-white text-charcoal border-2 border-charcoal px-8 py-3 rounded-full font-semibold hover:bg-gray-50 transition-all"
            >
              Call Us Now
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default WhyChoose

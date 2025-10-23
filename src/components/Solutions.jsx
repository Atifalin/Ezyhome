import React from 'react'
import { motion } from 'framer-motion'
import { Lightbulb, Droplet, Crown, Check, ArrowRight } from 'lucide-react'

const Solutions = () => {
  const packages = [
    {
      name: 'Smart Starter Kit',
      price: '₹20,000 - ₹25,000',
      color: 'from-green-400 to-green-600',
      icon: Lightbulb,
      description: 'Perfect for apartments and new homeowners',
      features: [
        'Voice-controlled lights, fans, and plugs',
        'Alexa / Google Home integration',
        'Smart TV & AC IR control',
        'Mobile app control',
        'Basic automation scenes',
      ],
      popular: false,
    },
    {
      name: 'Comfort & Utility Automation',
      price: '₹50,000 - ₹80,000',
      color: 'from-blue-400 to-blue-600',
      icon: Droplet,
      description: 'Smart savings meet daily convenience',
      features: [
        'Water motor auto ON/OFF with tank sensors',
        'Energy monitoring plugs & temperature sensors',
        'CCTV & smart doorbells',
        'Custom wall-mount control panels',
        'Advanced automation routines',
        'Remote access from anywhere',
      ],
      popular: true,
    },
    {
      name: 'EzyPath Elite Smart Living',
      price: '₹2 - 5 Lakh',
      color: 'from-purple-400 to-purple-600',
      icon: Crown,
      description: 'The ultimate luxury home experience',
      features: [
        'Central dashboard & mobile app',
        'Smart curtains, climate control, and multi-room scenes',
        'Motion, gas, and fire sensors',
        'Cloud CCTV access + security backup',
        'Voice control in every room',
        'Professional installation & training',
        '1-year premium support',
      ],
      popular: false,
    },
  ]

  return (
    <section id="solutions" className="py-20 bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-poppins font-bold text-charcoal mb-4">
            Our <span className="text-teal">Solutions</span>
          </h2>
          <div className="w-24 h-1 bg-teal mx-auto mb-6"></div>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Choose the perfect package for your smart home journey
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {packages.map((pkg, index) => (
            <motion.div
              key={pkg.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              whileHover={{ y: -10 }}
              className={`relative bg-white rounded-2xl shadow-xl overflow-hidden ${
                pkg.popular ? 'ring-4 ring-teal scale-105' : ''
              }`}
            >
              {pkg.popular && (
                <div className="absolute top-0 right-0 bg-teal text-white px-4 py-1 rounded-bl-lg font-semibold text-sm">
                  Most Popular
                </div>
              )}

              {/* Header */}
              <div className={`bg-gradient-to-br ${pkg.color} p-8 text-white`}>
                <div className="w-16 h-16 bg-white/20 rounded-xl flex items-center justify-center mb-4 backdrop-blur-sm">
                  <pkg.icon size={32} />
                </div>
                <h3 className="text-2xl font-poppins font-bold mb-2">{pkg.name}</h3>
                <p className="text-3xl font-bold mb-2">{pkg.price}</p>
                <p className="text-white/90 text-sm">{pkg.description}</p>
              </div>

              {/* Features */}
              <div className="p-8">
                <ul className="space-y-4 mb-8">
                  {pkg.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start space-x-3">
                      <div className="flex-shrink-0 w-6 h-6 bg-teal/10 rounded-full flex items-center justify-center mt-0.5">
                        <Check size={16} className="text-teal" />
                      </div>
                      <span className="text-gray-700">{feature}</span>
                    </li>
                  ))}
                </ul>

                <a
                  href="#contact"
                  className={`group w-full flex items-center justify-center space-x-2 bg-gradient-to-r ${pkg.color} text-white px-6 py-3 rounded-full font-semibold hover:shadow-lg transition-all`}
                >
                  <span>Get Started</span>
                  <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                </a>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Additional Info */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 bg-gradient-to-r from-teal/10 to-blue-500/10 rounded-2xl p-8 border border-teal/20"
        >
          <div className="text-center">
            <h3 className="text-2xl font-poppins font-bold text-charcoal mb-4">
              Not sure which package is right for you?
            </h3>
            <p className="text-gray-600 mb-6">
              Book a free consultation and our experts will help you design the perfect smart home solution
            </p>
            <a
              href="#contact"
              className="inline-flex items-center space-x-2 bg-teal text-white px-8 py-3 rounded-full font-semibold hover:bg-teal/90 transition-all shadow-lg"
            >
              <span>Schedule Free Consultation</span>
              <ArrowRight size={20} />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Solutions

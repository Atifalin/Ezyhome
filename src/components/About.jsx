import React from 'react'
import { motion } from 'framer-motion'
import { Target, Heart, Wrench, Users } from 'lucide-react'

const About = () => {
  const values = [
    { icon: Target, title: 'Reliable', description: 'Built to last with quality components' },
    { icon: Heart, title: 'Affordable', description: 'Smart living for every budget' },
    { icon: Wrench, title: 'Customizable', description: 'Tailored to your unique needs' },
    { icon: Users, title: 'Locally Supported', description: 'On-site service across South India' },
  ]

  return (
    <section id="about" className="py-20 bg-gradient-to-b from-white to-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-poppins font-bold text-charcoal mb-4">
            About <span className="text-teal">EzyPath</span>
          </h2>
          <div className="w-24 h-1 bg-teal mx-auto mb-6"></div>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Founded by passionate engineers blending technology and home comfort
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
          {/* Story */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            <div className="bg-gradient-to-br from-teal/10 to-blue-500/10 p-8 rounded-2xl border border-teal/20">
              <h3 className="text-2xl font-poppins font-semibold text-charcoal mb-4">
                Our Story
              </h3>
              <p className="text-gray-700 leading-relaxed mb-4">
                EzyPath Home Systems was born from a simple vision: to make smart living accessible and beautiful for every Indian home. Based in Ballari, Karnataka, we serve all of South India with cutting-edge home automation solutions.
              </p>
              <p className="text-gray-700 leading-relaxed">
                Our setups are <span className="font-semibold text-teal">locally built and customized</span> with 3D-printed enclosures and branded fittings designed in-house for a cleaner, wire-free look that seamlessly integrates with your home's aesthetics.
              </p>
            </div>

            <div className="bg-gradient-to-br from-blue-500/10 to-purple-500/10 p-8 rounded-2xl border border-blue-500/20">
              <h3 className="text-2xl font-poppins font-semibold text-charcoal mb-4">
                Our Mission
              </h3>
              <p className="text-gray-700 leading-relaxed italic">
                "To make smart living accessible and beautiful for every Indian home."
              </p>
            </div>
          </motion.div>

          {/* Image Placeholder */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="aspect-square rounded-2xl bg-gradient-to-br from-teal to-blue-500 p-1">
              <div className="w-full h-full bg-white rounded-2xl flex items-center justify-center">
                <div className="text-center p-8">
                  <div className="w-32 h-32 mx-auto mb-6 bg-gradient-to-br from-teal/20 to-blue-500/20 rounded-full flex items-center justify-center">
                    <Target size={64} className="text-teal" />
                  </div>
                  <p className="text-gray-600 text-lg">
                    Smart Home Automation
                    <br />
                    <span className="text-teal font-semibold">Made in India</span>
                  </p>
                </div>
              </div>
            </div>
            
            {/* Floating Elements */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 3, repeat: Infinity }}
              className="absolute -top-4 -right-4 bg-white rounded-xl shadow-xl p-4"
            >
              <div className="text-teal font-bold text-2xl">500+</div>
              <div className="text-gray-600 text-sm">Happy Homes</div>
            </motion.div>
            
            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 3, repeat: Infinity, delay: 1 }}
              className="absolute -bottom-4 -left-4 bg-white rounded-xl shadow-xl p-4"
            >
              <div className="text-teal font-bold text-2xl">24/7</div>
              <div className="text-gray-600 text-sm">Support</div>
            </motion.div>
          </motion.div>
        </div>

        {/* Values */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-6"
        >
          {values.map((value, index) => (
            <motion.div
              key={value.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -5 }}
              className="bg-white p-6 rounded-xl shadow-lg hover:shadow-2xl transition-all border border-gray-100"
            >
              <div className="w-12 h-12 bg-gradient-to-br from-teal to-blue-500 rounded-lg flex items-center justify-center mb-4">
                <value.icon className="text-white" size={24} />
              </div>
              <h4 className="font-poppins font-semibold text-charcoal mb-2">{value.title}</h4>
              <p className="text-sm text-gray-600">{value.description}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

export default About

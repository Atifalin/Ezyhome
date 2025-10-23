import React from 'react'
import { motion } from 'framer-motion'
import { Droplets, Zap, TrendingDown, Battery, Gauge, Sun } from 'lucide-react'

const Utility = () => {
  const features = [
    {
      icon: Droplets,
      title: 'Water Level Controllers',
      description: 'Automatic sump-tank automation. Never overflow or run dry again. Smart sensors monitor water levels 24/7.',
    },
    {
      icon: Gauge,
      title: 'Energy Dashboards',
      description: 'Real-time monitoring shows which appliances use the most power. Make informed decisions to save money.',
    },
    {
      icon: Zap,
      title: 'Smart Plugs',
      description: 'Automatically cut off idle loads. Schedule appliances to run during off-peak hours for maximum savings.',
    },
    {
      icon: Sun,
      title: 'Solar Integration',
      description: 'Optional solar power and battery integration. Reduce your electricity bills and go green.',
    },
    {
      icon: TrendingDown,
      title: 'Usage Analytics',
      description: 'Detailed reports on your consumption patterns. Track savings over time with beautiful graphs.',
    },
    {
      icon: Battery,
      title: 'Backup Systems',
      description: 'Seamless integration with inverters and UPS systems. Never lose connectivity during power cuts.',
    },
  ]

  const savings = [
    { amount: '₹10,000 - ₹15,000', period: 'per year', description: 'Average energy savings' },
    { amount: '30%', period: 'reduction', description: 'In water wastage' },
    { amount: '40%', period: 'less time', description: 'Managing utilities' },
  ]

  return (
    <section id="utility" className="py-20 bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-poppins font-bold text-charcoal mb-4">
            Utility & Energy <span className="text-teal">Management</span>
          </h2>
          <div className="w-24 h-1 bg-teal mx-auto mb-6"></div>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Save power. Save water. Save time.
          </p>
        </motion.div>

        {/* Savings Banner */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="grid md:grid-cols-3 gap-6 mb-16"
        >
          {savings.map((saving, index) => (
            <motion.div
              key={saving.description}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-gradient-to-br from-teal to-blue-500 p-8 rounded-2xl text-white text-center"
            >
              <div className="text-4xl md:text-5xl font-bold mb-2">{saving.amount}</div>
              <div className="text-xl font-semibold mb-2">{saving.period}</div>
              <div className="text-white/90">{saving.description}</div>
            </motion.div>
          ))}
        </motion.div>

        {/* Features Grid */}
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

        {/* ROI Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-gradient-to-r from-green-50 to-teal-50 rounded-2xl p-12 border-2 border-teal/20"
        >
          <div className="max-w-4xl mx-auto">
            <h3 className="text-3xl font-poppins font-bold text-charcoal mb-6 text-center">
              See How EzyPath Pays for Itself
            </h3>
            
            <div className="grid md:grid-cols-2 gap-8 mb-8">
              <div className="bg-white p-6 rounded-xl shadow-md">
                <h4 className="font-poppins font-semibold text-lg text-charcoal mb-4">
                  Before EzyPath
                </h4>
                <ul className="space-y-3 text-gray-600">
                  <li className="flex items-center space-x-2">
                    <span className="text-red-500">✗</span>
                    <span>High electricity bills from idle appliances</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <span className="text-red-500">✗</span>
                    <span>Water overflow and wastage</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <span className="text-red-500">✗</span>
                    <span>Manual monitoring of utilities</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <span className="text-red-500">✗</span>
                    <span>No visibility into consumption</span>
                  </li>
                </ul>
              </div>

              <div className="bg-gradient-to-br from-teal to-blue-500 p-6 rounded-xl shadow-md text-white">
                <h4 className="font-poppins font-semibold text-lg mb-4">
                  After EzyPath
                </h4>
                <ul className="space-y-3">
                  <li className="flex items-center space-x-2">
                    <span className="text-green-300">✓</span>
                    <span>30-40% reduction in energy costs</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <span className="text-green-300">✓</span>
                    <span>Zero water wastage with automation</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <span className="text-green-300">✓</span>
                    <span>Fully automated utility management</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <span className="text-green-300">✓</span>
                    <span>Real-time insights and control</span>
                  </li>
                </ul>
              </div>
            </div>

            <div className="text-center">
              <p className="text-xl text-gray-700 mb-6">
                <span className="font-bold text-teal">Average payback period: 2-3 years</span>
                <br />
                Then enjoy pure savings for the lifetime of your system!
              </p>
              <a
                href="#contact"
                className="inline-block bg-teal text-white px-8 py-3 rounded-full font-semibold hover:bg-teal/90 transition-all shadow-lg"
              >
                Calculate Your Savings
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Utility

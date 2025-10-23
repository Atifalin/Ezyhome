import React from 'react'
import { motion } from 'framer-motion'
import { TrendingDown, DollarSign, Clock, Gift } from 'lucide-react'

const ROI = () => {
  return (
    <section className="py-20 bg-gradient-to-br from-teal to-blue-500">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-poppins font-bold text-white mb-4">
            Smart Investment, Real Savings
          </h2>
          <div className="w-24 h-1 bg-white mx-auto mb-6"></div>
          <p className="text-xl text-white/90 max-w-3xl mx-auto">
            See how EzyPath saves ₹10,000–₹15,000 per year in energy costs
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
          {/* Left Side - Benefits */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            {[
              {
                icon: TrendingDown,
                title: 'Reduce Energy Bills',
                description: '30-40% reduction in electricity costs through smart automation and monitoring',
              },
              {
                icon: DollarSign,
                title: 'Quick Payback',
                description: 'Most systems pay for themselves in 2-3 years, then it\'s pure savings',
              },
              {
                icon: Clock,
                title: 'Save Time',
                description: 'Automated utilities mean no more manual monitoring or forgotten switches',
              },
              {
                icon: Gift,
                title: 'Increase Home Value',
                description: 'Smart homes sell faster and at premium prices in today\'s market',
              },
            ].map((benefit, index) => (
              <motion.div
                key={benefit.title}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="flex items-start space-x-4 bg-white/10 backdrop-blur-sm p-6 rounded-xl border border-white/20"
              >
                <div className="flex-shrink-0 w-12 h-12 bg-white rounded-lg flex items-center justify-center">
                  <benefit.icon className="text-teal" size={24} />
                </div>
                <div>
                  <h3 className="font-poppins font-semibold text-white text-lg mb-2">
                    {benefit.title}
                  </h3>
                  <p className="text-white/80">{benefit.description}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* Right Side - Calculator */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-white rounded-2xl p-8 shadow-2xl"
          >
            <h3 className="text-2xl font-poppins font-bold text-charcoal mb-6 text-center">
              Your Potential Savings
            </h3>

            <div className="space-y-6">
              {/* Monthly Savings */}
              <div className="bg-gradient-to-r from-green-50 to-teal-50 p-6 rounded-xl border-2 border-teal/20">
                <div className="text-sm text-gray-600 mb-2">Monthly Energy Savings</div>
                <div className="text-4xl font-bold text-teal mb-2">₹1,200</div>
                <div className="text-sm text-gray-600">Average per household</div>
              </div>

              {/* Annual Savings */}
              <div className="bg-gradient-to-r from-blue-50 to-purple-50 p-6 rounded-xl border-2 border-blue-500/20">
                <div className="text-sm text-gray-600 mb-2">Annual Savings</div>
                <div className="text-4xl font-bold text-blue-600 mb-2">₹14,400</div>
                <div className="text-sm text-gray-600">Plus water savings</div>
              </div>

              {/* 5 Year Projection */}
              <div className="bg-gradient-to-r from-purple-50 to-pink-50 p-6 rounded-xl border-2 border-purple-500/20">
                <div className="text-sm text-gray-600 mb-2">5-Year Savings</div>
                <div className="text-4xl font-bold text-purple-600 mb-2">₹72,000+</div>
                <div className="text-sm text-gray-600">Long-term value</div>
              </div>

              <div className="text-center pt-4">
                <p className="text-gray-600 mb-4">
                  *Based on average 3BHK home in South India
                </p>
                <a
                  href="#contact"
                  className="inline-block bg-gradient-to-r from-teal to-blue-500 text-white px-8 py-3 rounded-full font-semibold hover:shadow-lg transition-all"
                >
                  Calculate Your Savings
                </a>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Refer & Earn */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20"
        >
          <div className="text-center">
            <Gift className="text-white mx-auto mb-4" size={48} />
            <h3 className="text-3xl font-poppins font-bold text-white mb-4">
              Refer & Earn Program
            </h3>
            <p className="text-xl text-white/90 mb-6">
              Get ₹1,000 credit for every friend you refer who installs EzyPath
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a
                href="#contact"
                className="bg-white text-teal px-8 py-3 rounded-full font-semibold hover:bg-gray-100 transition-all shadow-lg"
              >
                Start Referring
              </a>
              <span className="text-white/80">No limit on referrals!</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default ROI

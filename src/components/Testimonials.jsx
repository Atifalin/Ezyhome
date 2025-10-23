import React from 'react'
import { motion } from 'framer-motion'
import { Star, Quote } from 'lucide-react'

const Testimonials = () => {
  const testimonials = [
    {
      name: 'Rajesh Kumar',
      location: 'Bangalore, Karnataka',
      rating: 5,
      text: 'EzyPath transformed our home! The water motor automation alone has saved us so much hassle. The team was professional and the installation was seamless.',
      type: 'Homeowner',
    },
    {
      name: 'Priya Sharma',
      location: 'Hyderabad, Telangana',
      rating: 5,
      text: 'As an NRI, I wanted to automate my parents\' home. EzyPath made it so easy with remote monitoring. Now I can check on everything from the US!',
      type: 'NRI Customer',
    },
    {
      name: 'Vikram Reddy',
      location: 'Ballari, Karnataka',
      rating: 5,
      text: 'The Elite package is worth every rupee. Voice control, security cameras, and energy monitoring - everything works perfectly together. Highly recommended!',
      type: 'Villa Owner',
    },
    {
      name: 'Anita Desai',
      location: 'Mysore, Karnataka',
      rating: 5,
      text: 'We started with the Starter Kit and loved it so much we upgraded! The 3D-printed panels look so clean and modern. Great local service too.',
      type: 'Apartment Owner',
    },
    {
      name: 'Mohammed Ali',
      location: 'Mangalore, Karnataka',
      rating: 5,
      text: 'The energy savings are real! Our electricity bill dropped by 35% in the first month. The smart plugs and monitoring dashboard are game-changers.',
      type: 'Business Owner',
    },
    {
      name: 'Lakshmi Iyer',
      location: 'Chennai, Tamil Nadu',
      rating: 5,
      text: 'Excellent support team! They helped us customize everything to our needs. The security system gives us complete peace of mind.',
      type: 'Homeowner',
    },
  ]

  return (
    <section className="py-20 bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-poppins font-bold text-charcoal mb-4">
            What Our <span className="text-teal">Customers Say</span>
          </h2>
          <div className="w-24 h-1 bg-teal mx-auto mb-6"></div>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Real experiences from real homeowners across South India
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -5 }}
              className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all border border-gray-100 relative"
            >
              <Quote className="absolute top-6 right-6 text-teal/20" size={48} />
              
              <div className="relative z-10">
                {/* Rating */}
                <div className="flex items-center space-x-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} size={20} className="fill-yellow-400 text-yellow-400" />
                  ))}
                </div>

                {/* Text */}
                <p className="text-gray-700 leading-relaxed mb-6 italic">
                  "{testimonial.text}"
                </p>

                {/* Author */}
                <div className="border-t border-gray-200 pt-4">
                  <div className="font-poppins font-semibold text-charcoal">
                    {testimonial.name}
                  </div>
                  <div className="text-sm text-gray-500">{testimonial.location}</div>
                  <div className="text-xs text-teal font-medium mt-1">
                    {testimonial.type}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Trust Indicators */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8"
        >
          {[
            { number: '500+', label: 'Happy Customers' },
            { number: '4.9/5', label: 'Average Rating' },
            { number: '98%', label: 'Satisfaction Rate' },
            { number: '50+', label: 'Cities Served' },
          ].map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="text-center"
            >
              <div className="text-4xl font-bold text-teal mb-2">{stat.number}</div>
              <div className="text-gray-600">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

export default Testimonials

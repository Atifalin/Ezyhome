import React from 'react'
import { Facebook, Twitter, Instagram, Linkedin, Youtube, Mail, Phone, MapPin } from 'lucide-react'

const Footer = () => {
  const currentYear = new Date().getFullYear()

  const quickLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About Us', href: '#about' },
    { name: 'Solutions', href: '#solutions' },
    { name: 'Security', href: '#security' },
    { name: 'Utility Management', href: '#utility' },
    { name: 'Contact', href: '#contact' },
  ]

  const solutions = [
    { name: 'Smart Starter Kit', href: '#solutions' },
    { name: 'Comfort & Utility', href: '#solutions' },
    { name: 'Elite Smart Living', href: '#solutions' },
    { name: 'CCTV Systems', href: '#security' },
    { name: 'Energy Management', href: '#utility' },
  ]

  const support = [
    { name: 'FAQ', href: '#' },
    { name: 'Installation Guide', href: '#' },
    { name: 'Warranty', href: '#' },
    { name: 'Support Center', href: '#' },
    { name: 'Blog', href: '#' },
  ]

  return (
    <footer className="bg-gradient-to-b from-charcoal to-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Company Info */}
          <div>
            <div className="flex items-center space-x-2 mb-6">
              <div className="w-10 h-10 bg-gradient-to-br from-teal to-blue-500 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-xl">E</span>
              </div>
              <div>
                <h3 className="font-poppins font-bold text-xl">EzyPath</h3>
                <p className="text-xs text-gray-400">Home Systems</p>
              </div>
            </div>
            <p className="text-gray-400 mb-6 leading-relaxed">
              Your Path to Smarter Living. Making smart home automation accessible and beautiful for every Indian home.
            </p>
            <div className="space-y-3">
              <div className="flex items-center space-x-3 text-gray-400">
                <MapPin size={18} className="flex-shrink-0" />
                <span className="text-sm">Ballari, Karnataka</span>
              </div>
              <div className="flex items-center space-x-3 text-gray-400">
                <Phone size={18} className="flex-shrink-0" />
                <a href="tel:+919535760145" className="text-sm hover:text-teal transition-colors">
                  +91 95357 60145
                </a>
              </div>
              <div className="flex items-center space-x-3 text-gray-400">
                <Mail size={18} className="flex-shrink-0" />
                <a href="mailto:info@ezypath.in" className="text-sm hover:text-teal transition-colors">
                  info@ezypath.in
                </a>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-poppins font-semibold text-lg mb-6">Quick Links</h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-gray-400 hover:text-teal transition-colors text-sm"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Solutions */}
          <div>
            <h4 className="font-poppins font-semibold text-lg mb-6">Our Solutions</h4>
            <ul className="space-y-3">
              {solutions.map((solution) => (
                <li key={solution.name}>
                  <a
                    href={solution.href}
                    className="text-gray-400 hover:text-teal transition-colors text-sm"
                  >
                    {solution.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="font-poppins font-semibold text-lg mb-6">Support</h4>
            <ul className="space-y-3 mb-6">
              {support.map((item) => (
                <li key={item.name}>
                  <a
                    href={item.href}
                    className="text-gray-400 hover:text-teal transition-colors text-sm"
                  >
                    {item.name}
                  </a>
                </li>
              ))}
            </ul>
            
            {/* Certifications */}
            <div>
              <h5 className="font-poppins font-semibold text-sm mb-3">Compatible With</h5>
              <div className="flex flex-wrap gap-2">
                {['Alexa', 'Google', 'Tuya', 'HomeKit'].map((cert) => (
                  <span
                    key={cert}
                    className="text-xs bg-white/10 px-3 py-1 rounded-full border border-white/20"
                  >
                    {cert}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Social Media & Bottom Bar */}
        <div className="border-t border-gray-800 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            {/* Social Links */}
            <div className="flex items-center space-x-4">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-teal transition-all"
              >
                <Facebook size={20} />
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-teal transition-all"
              >
                <Twitter size={20} />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-teal transition-all"
              >
                <Instagram size={20} />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-teal transition-all"
              >
                <Linkedin size={20} />
              </a>
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-teal transition-all"
              >
                <Youtube size={20} />
              </a>
            </div>

            {/* Copyright */}
            <div className="text-gray-400 text-sm text-center md:text-right">
              <p>© {currentYear} EzyPath Home Systems. All rights reserved.</p>
              <p className="mt-1">
                <a href="#" className="hover:text-teal transition-colors">Privacy Policy</a>
                {' • '}
                <a href="#" className="hover:text-teal transition-colors">Terms of Service</a>
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Made with love badge */}
      <div className="bg-gray-900 py-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-gray-500 text-sm">
            Made with <span className="text-red-500">❤</span> in India for Indian Homes
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer

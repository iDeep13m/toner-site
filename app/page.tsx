'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'

export default function Home() {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  const products = [
    {
      title: 'Compatible Laser Toner',
      description: 'High-quality laser toner cartridges compatible with major printer brands',
      href: '/products#laser',
      icon: '🖨️'
    },
    {
      title: 'Copier/Digital Toner',
      description: 'Premium toner solutions for digital copiers and multifunction devices',
      href: '/products#copier',
      icon: '📄'
    },
    {
      title: 'Color Toner',
      description: 'Vibrant, long-lasting color toner for professional printing',
      href: '/products#color',
      icon: '🎨'
    },
    {
      title: 'Wide Format Toner',
      description: 'Specialized toner for wide format copiers and printers',
      href: '/products#wide-format',
      icon: '📐'
    },
  ]

  const stats = [
    { label: 'Years in Business', value: '30+' },
    { label: 'Countries Served', value: '15+' },
    { label: 'Production Units', value: '2' },
    { label: 'ISO Certifications', value: '4' },
  ]

  const features = [
    {
      title: 'Investor Relations',
      description: 'Access financial reports, annual statements, and corporate governance information',
      href: '/investor-relations',
      gradient: 'from-blue-500 to-cyan-500'
    },
    {
      title: 'Request Catalog',
      description: 'Download our complete product catalog with technical specifications',
      href: '/products',
      gradient: 'from-purple-500 to-pink-500'
    },
    {
      title: 'Research & Development',
      description: 'Learn about our cutting-edge R&D facilities and quality control processes',
      href: '/research-development',
      gradient: 'from-orange-500 to-red-500'
    },
    {
      title: 'Toner Technology',
      description: 'Discover our advanced manufacturing processes and green initiatives',
      href: '/research-development/toner-technology',
      gradient: 'from-green-500 to-emerald-500'
    },
  ]

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-primary-600 via-primary-700 to-primary-900 text-white overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }} />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32">
          <div className="text-center">
            <div className={`inline-block px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full text-sm font-medium mb-8 ${mounted ? 'animate-fade-in' : 'opacity-0'}`}>
              🏆 India's Largest Manufacturer & Exporter of Compatible Toners
            </div>
            <h1 className={`text-4xl md:text-6xl lg:text-7xl font-display font-bold mb-6 ${mounted ? 'animate-slide-up' : 'opacity-0'}`} style={{ animationDelay: '0.1s' }}>
              Indian Toners &<br />
              <span className="text-accent-400">Developers Ltd.</span>
            </h1>
            <p className={`text-xl md:text-2xl text-primary-100 mb-8 max-w-3xl mx-auto ${mounted ? 'animate-slide-up' : 'opacity-0'}`} style={{ animationDelay: '0.2s' }}>
              Manufacturing high-quality compatible toner solutions since 1992. 
              Trusted by customers in 15+ countries worldwide.
            </p>
            <div className={`flex flex-col sm:flex-row gap-4 justify-center ${mounted ? 'animate-slide-up' : 'opacity-0'}`} style={{ animationDelay: '0.3s' }}>
              <Link
                href="/products"
                className="px-8 py-4 bg-white text-primary-700 font-semibold rounded-lg hover:bg-primary-50 transition-all transform hover:scale-105"
              >
                View Products
              </Link>
              <Link
                href="/contact"
                className="px-8 py-4 bg-primary-700/50 backdrop-blur-sm border-2 border-white/30 text-white font-semibold rounded-lg hover:bg-primary-600/50 transition-all"
              >
                Contact Us
              </Link>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-20">
            {stats.map((stat, index) => (
              <div 
                key={stat.label} 
                className={`text-center ${mounted ? 'animate-slide-up' : 'opacity-0'}`}
                style={{ animationDelay: `${0.4 + index * 0.1}s` }}
              >
                <div className="text-4xl md:text-5xl font-bold text-accent-400 mb-2">{stat.value}</div>
                <div className="text-sm md:text-base text-primary-200">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Wave Divider */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full">
            <path d="M0 120L60 110C120 100 240 80 360 70C480 60 600 60 720 65C840 70 960 80 1080 85C1200 90 1320 90 1380 90L1440 90V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0Z" fill="white"/>
          </svg>
        </div>
      </section>

      {/* Products Grid */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-display font-bold text-neutral-900 mb-4">
              Our Products
            </h2>
            <p className="text-lg text-neutral-600 max-w-2xl mx-auto">
              Comprehensive range of compatible toners for all major printer and copier brands
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {products.map((product, index) => (
              <Link
                key={product.title}
                href={product.href}
                className="group relative bg-gradient-to-br from-neutral-50 to-neutral-100 rounded-2xl p-8 hover:shadow-xl transition-all duration-300 border border-neutral-200"
              >
                <div className="text-4xl mb-4 transform group-hover:scale-110 transition-transform">
                  {product.icon}
                </div>
                <h3 className="text-xl font-display font-bold text-neutral-900 mb-3 group-hover:text-primary-600 transition-colors">
                  {product.title}
                </h3>
                <p className="text-neutral-600 text-sm mb-4">
                  {product.description}
                </p>
                <div className="flex items-center text-primary-600 font-medium text-sm">
                  Learn More
                  <svg className="w-4 h-4 ml-2 transform group-hover:translate-x-2 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-20 bg-gradient-to-br from-neutral-50 to-neutral-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-display font-bold text-neutral-900 mb-6">
                Welcome to Indian Toners & Developers Ltd
              </h2>
              <p className="text-lg text-neutral-700 mb-6 leading-relaxed">
                Indian Toners & Developers Ltd. operates two state-of-the-art production units. 
                Unit 1 is located at Rampur, U.P., and Unit 2 is located at Sitarganj, Uttarakhand.
              </p>
              <p className="text-lg text-neutral-700 mb-6 leading-relaxed">
                As India's largest manufacturer and exporter of compatible Color Copier toners, 
                we have been delivering quality since our incorporation in 1990, with manufacturing 
                commencing in 1992.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  href="/about"
                  className="px-6 py-3 bg-primary-600 text-white font-semibold rounded-lg hover:bg-primary-700 transition-colors text-center"
                >
                  Learn More About Us
                </Link>
                <Link
                  href="/about/distribution"
                  className="px-6 py-3 border-2 border-primary-600 text-primary-600 font-semibold rounded-lg hover:bg-primary-50 transition-colors text-center"
                >
                  Distribution Network
                </Link>
              </div>
            </div>

            <div className="relative">
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-white rounded-2xl p-6 shadow-lg">
                  <div className="text-3xl font-bold text-primary-600 mb-2">Unit 1</div>
                  <div className="text-neutral-700 font-medium mb-1">Rampur</div>
                  <div className="text-sm text-neutral-500">Uttar Pradesh</div>
                </div>
                <div className="bg-white rounded-2xl p-6 shadow-lg mt-8">
                  <div className="text-3xl font-bold text-primary-600 mb-2">Unit 2</div>
                  <div className="text-neutral-700 font-medium mb-1">Sitarganj</div>
                  <div className="text-sm text-neutral-500">Uttarakhand</div>
                </div>
              </div>
              <div className="mt-4 bg-white rounded-2xl p-6 shadow-lg">
                <h3 className="font-display font-bold text-lg text-neutral-900 mb-3">
                  Quality Certifications
                </h3>
                <div className="flex flex-wrap gap-2">
                  {['ISO 9001', 'ISO 14001', 'ISO 45001', 'STMC'].map((cert) => (
                    <span key={cert} className="px-3 py-1 bg-primary-50 text-primary-700 text-sm font-medium rounded-full">
                      {cert}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {features.map((feature) => (
              <Link
                key={feature.title}
                href={feature.href}
                className="group relative bg-gradient-to-br from-neutral-900 to-neutral-800 rounded-2xl p-8 overflow-hidden hover:scale-[1.02] transition-transform"
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${feature.gradient} opacity-10 group-hover:opacity-20 transition-opacity`} />
                <div className="relative">
                  <h3 className="text-2xl font-display font-bold text-white mb-3">
                    {feature.title}
                  </h3>
                  <p className="text-neutral-300 mb-4">
                    {feature.description}
                  </p>
                  <div className="flex items-center text-white font-medium">
                    Explore
                    <svg className="w-5 h-5 ml-2 transform group-hover:translate-x-2 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* News Section */}
      <section className="py-20 bg-gradient-to-br from-primary-50 to-accent-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-display font-bold text-neutral-900 mb-4">
              Latest News & Updates
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow">
              <div className="text-sm text-primary-600 font-semibold mb-2">Recent</div>
              <h3 className="text-lg font-bold text-neutral-900 mb-2">
                ITDL Production Capacity Enhanced
              </h3>
              <p className="text-neutral-600 text-sm mb-4">
                Expansion of manufacturing capabilities to meet growing global demand
              </p>
              <a href="#" className="text-primary-600 font-medium text-sm hover:underline">
                Read More →
              </a>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow">
              <div className="text-sm text-primary-600 font-semibold mb-2">Achievement</div>
              <h3 className="text-lg font-bold text-neutral-900 mb-2">
                ISO 45001:2018 Certification Received
              </h3>
              <p className="text-neutral-600 text-sm mb-4">
                Recognition for occupational health and safety management excellence
              </p>
              <a href="#" className="text-primary-600 font-medium text-sm hover:underline">
                Read More →
              </a>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow">
              <div className="text-sm text-primary-600 font-semibold mb-2">Sustainability</div>
              <h3 className="text-lg font-bold text-neutral-900 mb-2">
                Solar Plant Capacity Enhanced
              </h3>
              <p className="text-neutral-600 text-sm mb-4">
                Commitment to renewable energy and environmental responsibility
              </p>
              <a href="#" className="text-primary-600 font-medium text-sm hover:underline">
                Read More →
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-neutral-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-display font-bold mb-6">
            Ready to Get Started?
          </h2>
          <p className="text-xl text-neutral-300 mb-8 max-w-2xl mx-auto">
            Contact us today to learn more about our products and how we can meet your toner requirements.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/contact"
              className="px-8 py-4 bg-primary-600 text-white font-semibold rounded-lg hover:bg-primary-700 transition-colors"
            >
              Send Inquiry
            </Link>
            <Link
              href="/products"
              className="px-8 py-4 bg-white/10 backdrop-blur-sm border-2 border-white/30 text-white font-semibold rounded-lg hover:bg-white/20 transition-colors"
            >
              Request Catalog
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}

import Link from 'next/link'

export default function AboutPage() {
  const milestones = [
    { year: '1990', event: 'Company Incorporated' },
    { year: '1992', event: 'Manufacturing Commenced' },
    { year: '2000', event: 'ISO 9001 Certification' },
    { year: '2005', event: 'Unit 2 Established in Sitarganj' },
    { year: '2010', event: 'Became India\'s Largest Toner Manufacturer' },
    { year: '2015', event: 'Expanded to 15+ Countries' },
    { year: '2020', event: 'ISO 14001 & ISO 45001 Certifications' },
    { year: '2024', event: 'Production Capacity Enhanced by 50%' },
  ]

  const certifications = [
    { name: 'ISO 9001:2015', description: 'Quality Management Systems' },
    { name: 'ISO 14001:2015', description: 'Environmental Management' },
    { name: 'ISO 45001:2018', description: 'Occupational Health & Safety' },
    { name: 'STMC Certified', description: 'Test Methods Certification' },
  ]

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary-600 to-primary-800 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-display font-bold mb-6">
              About Indian Toners
            </h1>
            <p className="text-xl text-primary-100 max-w-3xl mx-auto">
              India's largest manufacturer and exporter of compatible toner solutions since 1992
            </p>
          </div>
        </div>
      </section>

      {/* Company Profile */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-display font-bold text-neutral-900 mb-6">
                Company Profile
              </h2>
              <div className="space-y-4 text-lg text-neutral-700 leading-relaxed">
                <p>
                  Indian Toners & Developers Ltd. (ITDL) has established itself as India's premier 
                  manufacturer and exporter of compatible toner cartridges and bulk toner powder.
                </p>
                <p>
                  Founded in 1990 and commencing operations in 1992, we operate two state-of-the-art 
                  manufacturing facilities in Rampur (Uttar Pradesh) and Sitarganj (Uttarakhand), 
                  serving customers across 15+ countries worldwide.
                </p>
                <p>
                  Our commitment to quality, innovation, and customer satisfaction has made us the 
                  preferred partner for businesses seeking reliable, cost-effective toner solutions.
                </p>
              </div>

              <div className="mt-8 grid grid-cols-2 gap-6">
                <div className="bg-primary-50 rounded-lg p-6">
                  <div className="text-3xl font-bold text-primary-600 mb-2">30+</div>
                  <div className="text-neutral-700 font-medium">Years in Business</div>
                </div>
                <div className="bg-accent-50 rounded-lg p-6">
                  <div className="text-3xl font-bold text-accent-600 mb-2">15+</div>
                  <div className="text-neutral-700 font-medium">Countries Served</div>
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <div className="bg-gradient-to-br from-primary-100 to-primary-50 rounded-2xl p-8">
                <h3 className="text-2xl font-bold text-primary-900 mb-4">Our Vision</h3>
                <p className="text-primary-800">
                  To be the global leader in compatible toner manufacturing, known for uncompromising 
                  quality, innovation, and environmental responsibility.
                </p>
              </div>

              <div className="bg-gradient-to-br from-accent-100 to-accent-50 rounded-2xl p-8">
                <h3 className="text-2xl font-bold text-accent-900 mb-4">Our Mission</h3>
                <p className="text-accent-800">
                  To deliver high-quality, cost-effective toner solutions while maintaining the 
                  highest standards of quality control, customer service, and environmental stewardship.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Production Units */}
      <section className="py-20 bg-neutral-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-display font-bold text-neutral-900 mb-4">
              Our Production Units
            </h2>
            <p className="text-lg text-neutral-600 max-w-2xl mx-auto">
              Two world-class manufacturing facilities equipped with cutting-edge technology
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white rounded-2xl p-8 shadow-lg">
              <div className="inline-block px-4 py-2 bg-primary-100 text-primary-700 font-semibold rounded-full text-sm mb-4">
                Unit 1
              </div>
              <h3 className="text-2xl font-bold text-neutral-900 mb-4">
                Rampur, Uttar Pradesh
              </h3>
              <p className="text-neutral-600 mb-6">
                Our original manufacturing facility, established in 1992, specializes in laser 
                toner production with advanced quality control systems.
              </p>
              <ul className="space-y-2">
                <li className="flex items-center text-neutral-700">
                  <svg className="w-5 h-5 text-primary-600 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  ISO Certified Manufacturing
                </li>
                <li className="flex items-center text-neutral-700">
                  <svg className="w-5 h-5 text-primary-600 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  Advanced R&D Laboratory
                </li>
                <li className="flex items-center text-neutral-700">
                  <svg className="w-5 h-5 text-primary-600 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  Automated Production Lines
                </li>
              </ul>
            </div>

            <div className="bg-white rounded-2xl p-8 shadow-lg">
              <div className="inline-block px-4 py-2 bg-accent-100 text-accent-700 font-semibold rounded-full text-sm mb-4">
                Unit 2
              </div>
              <h3 className="text-2xl font-bold text-neutral-900 mb-4">
                Sitarganj, Uttarakhand
              </h3>
              <p className="text-neutral-600 mb-6">
                Our expanded facility focusing on color copier toners and wide format solutions, 
                featuring state-of-the-art production technology.
              </p>
              <ul className="space-y-2">
                <li className="flex items-center text-neutral-700">
                  <svg className="w-5 h-5 text-accent-600 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  Color Toner Specialization
                </li>
                <li className="flex items-center text-neutral-700">
                  <svg className="w-5 h-5 text-accent-600 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  Solar Power Integration
                </li>
                <li className="flex items-center text-neutral-700">
                  <svg className="w-5 h-5 text-accent-600 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  Environmental Controls
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Certifications */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-display font-bold text-neutral-900 mb-4">
              Quality Certifications
            </h2>
            <p className="text-lg text-neutral-600 max-w-2xl mx-auto">
              Internationally recognized standards for quality, safety, and environmental management
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {certifications.map((cert) => (
              <div key={cert.name} className="bg-gradient-to-br from-neutral-50 to-white rounded-xl p-6 border-2 border-neutral-200 text-center">
                <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h3 className="text-lg font-bold text-neutral-900 mb-2">{cert.name}</h3>
                <p className="text-sm text-neutral-600">{cert.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Milestones */}
      <section className="py-20 bg-gradient-to-br from-primary-50 to-accent-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-display font-bold text-neutral-900 mb-4">
              Our Journey
            </h2>
            <p className="text-lg text-neutral-600 max-w-2xl mx-auto">
              Key milestones in our three-decade history of excellence
            </p>
          </div>

          <div className="relative">
            <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-primary-300 hidden lg:block" />
            
            <div className="space-y-8">
              {milestones.map((milestone, index) => (
                <div key={milestone.year} className={`flex items-center ${index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'}`}>
                  <div className={`flex-1 ${index % 2 === 0 ? 'lg:text-right lg:pr-12' : 'lg:text-left lg:pl-12'}`}>
                    <div className="bg-white rounded-xl p-6 shadow-lg inline-block">
                      <div className="text-2xl font-bold text-primary-600 mb-2">{milestone.year}</div>
                      <div className="text-neutral-700">{milestone.event}</div>
                    </div>
                  </div>
                  <div className="hidden lg:block w-4 h-4 bg-primary-600 rounded-full border-4 border-white shadow-lg z-10" />
                  <div className="flex-1" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-neutral-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-display font-bold mb-6">
            Learn More About Us
          </h2>
          <p className="text-xl text-neutral-300 mb-8 max-w-2xl mx-auto">
            Explore our distribution network, awards, and commitment to quality
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/about/distribution"
              className="px-8 py-4 bg-primary-600 text-white font-semibold rounded-lg hover:bg-primary-700 transition-colors"
            >
              Distribution Network
            </Link>
            <Link
              href="/about/awards"
              className="px-8 py-4 bg-white/10 backdrop-blur-sm border-2 border-white/30 text-white font-semibold rounded-lg hover:bg-white/20 transition-colors"
            >
              Awards & Recognition
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}

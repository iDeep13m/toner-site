'use client'

import Link from 'next/link'

export default function ProductsPage() {
  const productCategories = [
    {
      id: 'laser',
      title: 'Compatible Laser Toner',
      description: 'High-quality laser toner cartridges compatible with major printer brands including HP, Brother, Canon, and Samsung.',
      features: [
        'High page yield',
        'Consistent print quality',
        'Easy installation',
        'Cost-effective alternative to OEM cartridges',
      ],
      compatibleWith: ['HP LaserJet Pro', 'Brother HL Series', 'Canon LBP Series', 'Samsung ML Series'],
    },
    {
      id: 'copier',
      title: 'Copier/Digital Toner',
      description: 'Premium toner solutions for digital copiers and multifunction devices from leading manufacturers.',
      features: [
        'Superior image quality',
        'Reduced waste and downtime',
        'Environmentally friendly',
        'Wide compatibility range',
      ],
      compatibleWith: ['Ricoh Aficio', 'Konica Minolta Bizhub', 'Toshiba e-STUDIO', 'Sharp MX Series'],
    },
    {
      id: 'color',
      title: 'Compatible Color Toner',
      description: "India's largest manufacturer of compatible color copier toners. Vibrant, long-lasting color for professional printing.",
      features: [
        'Brilliant color reproduction',
        'Fade-resistant formulation',
        'Consistent color matching',
        'ISO certified quality',
      ],
      compatibleWith: ['HP Color LaserJet', 'Canon imageRUNNER', 'Xerox WorkCentre', 'Ricoh Aficio Color'],
    },
    {
      id: 'wide-format',
      title: 'Wide Format Copier & Printer Toner',
      description: 'Specialized toner for wide format copiers and printers used in engineering and architectural applications.',
      features: [
        'Large format printing',
        'Technical drawing quality',
        'High contrast output',
        'Durable prints',
      ],
      compatibleWith: ['Oce TDS Series', 'HP DesignJet', 'Canon imagePROGRAF', 'Xerox Wide Format'],
    },
  ]

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary-600 to-primary-800 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-display font-bold mb-6">
              Our Products
            </h1>
            <p className="text-xl text-primary-100 max-w-3xl mx-auto">
              Comprehensive range of compatible toners for laser printers, copiers, 
              and wide format devices from all major manufacturers.
            </p>
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-20">
            {productCategories.map((category, index) => (
              <div key={category.id} id={category.id} className="scroll-mt-20">
                <div className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${index % 2 === 1 ? 'lg:flex-row-reverse' : ''}`}>
                  {/* Content */}
                  <div className={index % 2 === 1 ? 'lg:order-2' : ''}>
                    <div className="inline-block px-4 py-2 bg-primary-100 text-primary-700 font-semibold rounded-full text-sm mb-4">
                      Product Category
                    </div>
                    <h2 className="text-3xl md:text-4xl font-display font-bold text-neutral-900 mb-4">
                      {category.title}
                    </h2>
                    <p className="text-lg text-neutral-600 mb-6">
                      {category.description}
                    </p>

                    {/* Features */}
                    <div className="mb-8">
                      <h3 className="text-lg font-semibold text-neutral-900 mb-4">Key Features:</h3>
                      <ul className="space-y-2">
                        {category.features.map((feature) => (
                          <li key={feature} className="flex items-start">
                            <svg className="w-6 h-6 text-primary-600 mr-3 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                            </svg>
                            <span className="text-neutral-700">{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Compatible Devices */}
                    <div className="mb-8">
                      <h3 className="text-lg font-semibold text-neutral-900 mb-3">Compatible With:</h3>
                      <div className="flex flex-wrap gap-2">
                        {category.compatibleWith.map((device) => (
                          <span
                            key={device}
                            className="px-3 py-1 bg-neutral-100 text-neutral-700 rounded-lg text-sm"
                          >
                            {device}
                          </span>
                        ))}
                      </div>
                    </div>

                    <Link
                      href="/contact"
                      className="inline-block px-8 py-3 bg-primary-600 text-white font-semibold rounded-lg hover:bg-primary-700 transition-colors"
                    >
                      Request Catalog
                    </Link>
                  </div>

                  {/* Image Placeholder */}
                  <div className={index % 2 === 1 ? 'lg:order-1' : ''}>
                    <div className="relative bg-gradient-to-br from-primary-100 to-accent-100 rounded-2xl p-12 aspect-square flex items-center justify-center">
                      <div className="text-center">
                        <div className="text-6xl mb-4">
                          {index === 0 && '🖨️'}
                          {index === 1 && '📄'}
                          {index === 2 && '🎨'}
                          {index === 3 && '📐'}
                        </div>
                        <div className="text-xl font-display font-bold text-neutral-700">
                          {category.title}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Packaging Section */}
      <section id="packaging" className="py-20 bg-neutral-50 scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-display font-bold text-neutral-900 mb-4">
              Packaging Options
            </h2>
            <p className="text-lg text-neutral-600 max-w-2xl mx-auto">
              We offer flexible packaging solutions to meet your specific requirements, 
              from bulk powder to retail-ready cartridges.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white rounded-xl p-8 shadow-lg">
              <div className="text-4xl mb-4">📦</div>
              <h3 className="text-xl font-bold text-neutral-900 mb-3">Bulk Powder</h3>
              <p className="text-neutral-600">
                Available in various quantities for refilling and remanufacturing operations.
              </p>
            </div>

            <div className="bg-white rounded-xl p-8 shadow-lg">
              <div className="text-4xl mb-4">🔧</div>
              <h3 className="text-xl font-bold text-neutral-900 mb-3">Bottles</h3>
              <p className="text-neutral-600">
                Convenient bottled toner for easy handling and storage in service centers.
              </p>
            </div>

            <div className="bg-white rounded-xl p-8 shadow-lg">
              <div className="text-4xl mb-4">🛒</div>
              <h3 className="text-xl font-bold text-neutral-900 mb-3">Cartridges</h3>
              <p className="text-neutral-600">
                Ready-to-use cartridges for direct end-user sales and distribution.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-display font-bold mb-6">
            Need a Custom Solution?
          </h2>
          <p className="text-xl text-primary-100 mb-8 max-w-2xl mx-auto">
            Our team can work with you to develop custom toner formulations and 
            packaging solutions for your specific requirements.
          </p>
          <Link
            href="/contact"
            className="inline-block px-8 py-4 bg-white text-primary-700 font-semibold rounded-lg hover:bg-primary-50 transition-colors"
          >
            Contact Our Team
          </Link>
        </div>
      </section>
    </div>
  )
}

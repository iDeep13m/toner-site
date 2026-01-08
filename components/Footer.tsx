import Link from 'next/link'

export default function Footer() {
  const footerLinks = {
    company: [
      { name: 'About', href: '/about' },
      { name: 'Distribution Network', href: '/about/distribution' },
      { name: 'Quality Control', href: '/research-development/quality-control' },
      { name: 'Toner Technology', href: '/research-development/toner-technology' },
    ],
    products: [
      { name: 'Laser Toner', href: '/products#laser' },
      { name: 'Copier/Digital Toner', href: '/products#copier' },
      { name: 'Wide Format Toner', href: '/products#wide-format' },
      { name: 'Packaging', href: '/products#packaging' },
    ],
    investors: [
      { name: 'Financials', href: '/investor-relations/financials' },
      { name: 'Annual Reports', href: '/investor-relations/annual-reports' },
      { name: 'Announcements', href: '/investor-relations/announcements' },
      { name: 'Corporate Governance', href: '/investor-relations/governance' },
    ],
    resources: [
      { name: 'FAQ', href: '/about/faq' },
      { name: 'Export Terms & Conditions', href: '/about/export-terms' },
      { name: 'Contact', href: '/contact' },
    ],
  }

  const brands = [
    'Brother', 'Canon', 'Toshiba', 'Hewlett-Packard', 'Ricoh', 
    'Konica Minolta', 'Kyocera Mita', 'Oce', 'Samsung', 'Sharp', 'Xerox'
  ]

  return (
    <footer className="bg-neutral-900 text-neutral-300">
      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          {/* Company Info */}
          <div className="lg:col-span-2">
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-10 h-10 bg-primary-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-lg">IT</span>
              </div>
              <div>
                <div className="font-display font-bold text-lg text-white">Indian Toners</div>
                <div className="text-xs text-neutral-400">& Developers Ltd.</div>
              </div>
            </div>
            <p className="text-sm text-neutral-400 mb-4 max-w-md">
              India's largest manufacturer and exporter of compatible color copier toners. 
              Manufacturing high-quality toners since 1992.
            </p>
            <div className="space-y-2 text-sm">
              <div>
                <span className="text-neutral-500">Corporate Office:</span>
                <p className="text-neutral-400">1223, DLF Tower 'B', Jasola<br />New Delhi - 110 025, India</p>
              </div>
              <div>
                <span className="text-neutral-500">Phone:</span>
                <a href="tel:+911145017000" className="text-neutral-400 hover:text-primary-400 ml-2">
                  +91-11-45017000
                </a>
              </div>
              <div>
                <span className="text-neutral-500">Email:</span>
                <a href="mailto:info@indiantoners.com" className="text-neutral-400 hover:text-primary-400 ml-2">
                  info@indiantoners.com
                </a>
              </div>
            </div>
          </div>

          {/* Footer Links */}
          <div>
            <h3 className="text-white font-semibold mb-4">Company</h3>
            <ul className="space-y-2">
              {footerLinks.company.map((link) => (
                <li key={link.name}>
                  <Link href={link.href} className="text-sm hover:text-primary-400 transition-colors">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">Products</h3>
            <ul className="space-y-2">
              {footerLinks.products.map((link) => (
                <li key={link.name}>
                  <Link href={link.href} className="text-sm hover:text-primary-400 transition-colors">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">Resources</h3>
            <ul className="space-y-2">
              {footerLinks.investors.map((link) => (
                <li key={link.name}>
                  <Link href={link.href} className="text-sm hover:text-primary-400 transition-colors">
                    {link.name}
                  </Link>
                </li>
              ))}
              {footerLinks.resources.map((link) => (
                <li key={link.name}>
                  <Link href={link.href} className="text-sm hover:text-primary-400 transition-colors">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Compatible Brands */}
        <div className="mt-12 pt-8 border-t border-neutral-800">
          <h4 className="text-white font-semibold mb-4">Compatible Toners For:</h4>
          <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-neutral-400">
            {brands.map((brand, index) => (
              <span key={brand}>
                {brand}®{index < brands.length - 1 && ''}
              </span>
            ))}
          </div>
          <p className="text-xs text-neutral-500 mt-4">
            The brand names and model designations stated above are the property of their respective OEM owners 
            and are used for identification purposes only. Indian Toners is not affiliated with or endorsed by these companies.
          </p>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-neutral-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-sm text-neutral-500">
              © {new Date().getFullYear()} Indian Toners & Developers Ltd. All rights reserved.
            </p>
            <div className="flex items-center space-x-6 text-sm text-neutral-500">
              <Link href="/about/export-terms" className="hover:text-primary-400 transition-colors">
                Terms & Conditions
              </Link>
              <Link href="/about/faq" className="hover:text-primary-400 transition-colors">
                FAQ
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

'use client'

import { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null)

  const navigation = [
    { name: 'Home', href: '/' },
    {
      name: 'Products',
      href: '/products',
      dropdown: [
        { name: 'Laser Toner', href: '/products#laser' },
        { name: 'Copier/Digital Toner', href: '/products#copier' },
        { name: 'Wide Format Toner', href: '/products#wide-format' },
        { name: 'Packaging', href: '/products#packaging' },
      ],
    },
    {
      name: 'Investor Relations',
      href: '/investor-relations',
      dropdown: [
        { name: 'Financials', href: '/investor-relations/financials' },
        { name: 'Annual Reports', href: '/investor-relations/annual-reports' },
        { name: 'Company Announcements', href: '/investor-relations/announcements' },
        { name: 'Corporate Governance', href: '/investor-relations/governance' },
        { name: 'Shareholding Pattern', href: '/investor-relations/shareholding' },
        { name: 'Investor Contact', href: '/investor-relations/contact' },
      ],
    },
    {
      name: 'R&D',
      href: '/research-development',
      dropdown: [
        { name: 'Research and Development', href: '/research-development' },
        { name: 'Quality Control', href: '/research-development/quality-control' },
        { name: 'Toner Technology', href: '/research-development/toner-technology' },
        { name: 'Green Company Initiative', href: '/research-development/green-initiative' },
      ],
    },
    {
      name: 'About',
      href: '/about',
      dropdown: [
        { name: 'Company Profile', href: '/about' },
        { name: 'Distribution Network', href: '/about/distribution' },
        { name: 'Milestones', href: '/about/milestones' },
        { name: 'Awards', href: '/about/awards' },
        { name: 'Export Terms & Conditions', href: '/about/export-terms' },
        { name: 'FAQ', href: '/about/faq' },
      ],
    },
    { name: 'Contact', href: '/contact' },
  ]

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm border-b border-neutral-200">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <Link href="/" className="flex-shrink-0">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-primary-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-xl">IT</span>
              </div>
              <div className="hidden sm:block">
                <div className="font-display font-bold text-xl text-neutral-900">Indian Toners</div>
                <div className="text-xs text-neutral-600">& Developers Ltd.</div>
              </div>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-1">
            {navigation.map((item) => (
              <div
                key={item.name}
                className="relative"
                onMouseEnter={() => item.dropdown && setActiveDropdown(item.name)}
                onMouseLeave={() => setActiveDropdown(null)}
              >
                <Link
                  href={item.href}
                  className="px-4 py-2 text-sm font-medium text-neutral-700 hover:text-primary-600 transition-colors"
                >
                  {item.name}
                  {item.dropdown && (
                    <svg className="inline-block ml-1 w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  )}
                </Link>

                {/* Dropdown */}
                {item.dropdown && activeDropdown === item.name && (
                  <div className="absolute top-full left-0 mt-1 w-64 bg-white rounded-lg shadow-xl border border-neutral-200 py-2 animate-fade-in">
                    {item.dropdown.map((dropItem) => (
                      <Link
                        key={dropItem.name}
                        href={dropItem.href}
                        className="block px-4 py-2 text-sm text-neutral-700 hover:bg-primary-50 hover:text-primary-700 transition-colors"
                      >
                        {dropItem.name}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* CTA Button */}
          <div className="hidden lg:block">
            <Link
              href="/contact"
              className="px-6 py-2.5 bg-primary-600 text-white font-medium rounded-lg hover:bg-primary-700 transition-colors"
            >
              Inquiry Form
            </Link>
          </div>

          {/* Mobile menu button */}
          <button
            type="button"
            className="lg:hidden p-2 rounded-md text-neutral-700"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            <span className="sr-only">Open menu</span>
            {mobileMenuOpen ? (
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </div>

        {/* Mobile menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden py-4 border-t border-neutral-200">
            {navigation.map((item) => (
              <div key={item.name} className="py-2">
                <Link
                  href={item.href}
                  className="block px-3 py-2 text-base font-medium text-neutral-700 hover:text-primary-600"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {item.name}
                </Link>
                {item.dropdown && (
                  <div className="pl-6 space-y-1">
                    {item.dropdown.map((dropItem) => (
                      <Link
                        key={dropItem.name}
                        href={dropItem.href}
                        className="block px-3 py-2 text-sm text-neutral-600 hover:text-primary-600"
                        onClick={() => setMobileMenuOpen(false)}
                      >
                        {dropItem.name}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
            <div className="mt-4 px-3">
              <Link
                href="/contact"
                className="block w-full text-center px-6 py-2.5 bg-primary-600 text-white font-medium rounded-lg hover:bg-primary-700"
                onClick={() => setMobileMenuOpen(false)}
              >
                Inquiry Form
              </Link>
            </div>
          </div>
        )}
      </nav>
    </header>
  )
}

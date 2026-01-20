import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const footerLinks = {
    Campaigns: [
      { name: 'Education for All', href: '/campaigns/education' },
      { name: 'Healthcare Initiative', href: '/campaigns/healthcare' },
      { name: 'Environmental Protection', href: '/campaigns/environment' },
      { name: 'Poverty Alleviation', href: '/campaigns/poverty' },
    ],
    Resources: [
      { name: 'Annual Report', href: '/resources/report' },
      { name: 'Transparency', href: '/resources/transparency' },
      { name: 'Volunteer', href: '/resources/volunteer' },
      { name: 'FAQs', href: '/resources/faq' },
    ],
    Legal: [
      { name: 'Privacy Policy', href: '/legal/privacy' },
      { name: 'Terms of Service', href: '/legal/terms' },
      { name: 'Cookie Policy', href: '/legal/cookies' },
      { name: 'Donor Rights', href: '/legal/donor-rights' },
    ],
    Connect: [
      { name: 'Contact Us', href: '/contact' },
      { name: 'Press', href: '/press' },
      { name: 'Careers', href: '/careers' },
      { name: 'Partnerships', href: '/partnerships' },
    ],
  };

  const socialLinks = [
    { name: 'Facebook', icon: '📘', href: '#' },
    { name: 'Twitter', icon: '🐦', href: '#' },
    { name: 'Instagram', icon: '📸', href: '#' },
    { name: 'LinkedIn', icon: '💼', href: '#' },
    { name: 'YouTube', icon: '🎥', href: '#' },
  ];

  return (
    <footer className="bg-gradient-to-b from-gray-50 to-white border-t border-gray-100">
      <div className="container mx-auto px-4 lg:px-8 py-12">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 mb-12">
          {/* Brand Column */}
          <div className="lg:col-span-2">
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary-500 to-secondary-500 flex items-center justify-center">
                <span className="text-white text-2xl">❤️</span>
              </div>
              <div>
                <h2 className="text-2xl font-bold bg-gradient-to-r from-primary-600 to-secondary-600 bg-clip-text text-transparent">
                  HopeForAll
                </h2>
                <p className="text-sm text-gray-500">Making a difference together</p>
              </div>
            </div>
            <p className="text-gray-600 mb-6 max-w-md">
              We're a non-profit organization dedicated to creating positive change through 
              transparent campaigns and impactful donations. Every contribution matters.
            </p>
            <div className="flex space-x-4">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  className="w-10 h-10 rounded-full bg-white border border-gray-200 flex items-center justify-center text-gray-600 hover:text-primary-600 hover:border-primary-200 hover:shadow-sm transition-all"
                  aria-label={social.name}
                >
                  <span className="text-lg">{social.icon}</span>
                </a>
              ))}
            </div>
          </div>

          {/* Links Columns */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h3 className="font-semibold text-gray-900 mb-4">{category}</h3>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link.name}>
                    <Link
                      to={link.href}
                      className="text-gray-600 hover:text-primary-600 transition-colors"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Divider */}
        <div className="border-t border-gray-200 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="mb-4 md:mb-0">
              <p className="text-gray-600">
                © {currentYear} HopeForAll NGO. All rights reserved.
              </p>
              <p className="text-sm text-gray-500 mt-1">
                Registered Charity #12345 | Tax ID #67890
              </p>
            </div>

            <div className="flex items-center space-x-6">
              <div className="flex items-center space-x-2">
                <span className="text-green-600">🔒</span>
                <span className="text-sm text-gray-600">Secure & Transparent</span>
              </div>
              <div className="flex items-center space-x-2">
                <span className="text-blue-600">📈</span>
                <span className="text-sm text-gray-600">100% Fund Utilization</span>
              </div>
              <div className="flex items-center space-x-2">
                <span className="text-purple-600">⭐</span>
                <span className="text-sm text-gray-600">4.9/5 Trust Score</span>
              </div>
            </div>
          </div>

          {/* Trust Badges */}
          <div className="mt-8 flex flex-wrap justify-center gap-6">
            <div className="px-4 py-2 bg-white border border-gray-200 rounded-lg flex items-center space-x-2">
              <span className="text-green-600">✅</span>
              <span className="text-sm font-medium">80G Tax Exemption</span>
            </div>
            <div className="px-4 py-2 bg-white border border-gray-200 rounded-lg flex items-center space-x-2">
              <span className="text-blue-600">🏛️</span>
              <span className="text-sm font-medium">FCRA Registered</span>
            </div>
            <div className="px-4 py-2 bg-white border border-gray-200 rounded-lg flex items-center space-x-2">
              <span className="text-yellow-600">⭐</span>
              <span className="text-sm font-medium">Guidestar Platinum</span>
            </div>
            <div className="px-4 py-2 bg-white border border-gray-200 rounded-lg flex items-center space-x-2">
              <span className="text-red-600">❤️</span>
              <span className="text-sm font-medium">COVID-19 Responder</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
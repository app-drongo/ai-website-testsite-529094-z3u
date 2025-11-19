'use client';

import React from 'react';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';
import { Separator } from '@/components/ui/separator';

export default function Footer() {
  const navigate = useSmartNavigation();

  const footerConfig = {
    companyName: 'TechCorp',
    tagline: 'Building the future with innovative technology solutions',
    copyright: '© 2024 TechCorp. All rights reserved.',
    sections: {
      company: {
        title: 'Company',
        links: [
          { label: 'About', href: '/about' },
          { label: 'Contact', href: '/contact' },
        ],
      },
      legal: {
        title: 'Legal',
        links: [
          { label: 'Privacy Policy', href: '/privacy' },
          { label: 'Terms of Service', href: '/terms' },
        ],
      },
    },
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-background border-t border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Footer Content */}
        <div className="py-12 lg:py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
            {/* Brand Section */}
            <div className="lg:col-span-2">
              <div className="mb-4">
                <h3 className="text-xl font-bold text-foreground">
                  <span data-editable="companyName">{footerConfig.companyName}</span>
                </h3>
              </div>
              <p className="text-muted-foreground text-sm leading-relaxed mb-6 max-w-md">
                <span data-editable="tagline">{footerConfig.tagline}</span>
              </p>
              <button
                onClick={scrollToTop}
                className="inline-flex items-center text-sm text-muted-foreground hover:text-foreground transition-colors duration-200 group"
                aria-label="Back to top"
              >
                <svg
                  className="w-4 h-4 mr-2 transition-transform duration-200 group-hover:-translate-y-0.5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M5 10l7-7m0 0l7 7m-7-7v18"
                  />
                </svg>
                Back to top
              </button>
            </div>

            {/* Company Links */}
            <div>
              <h4 className="text-sm font-semibold text-foreground mb-4">
                <span data-editable="companySectionTitle">
                  {footerConfig.sections.company.title}
                </span>
              </h4>
              <ul className="space-y-3">
                {footerConfig.sections.company.links.map((link, index) => (
                  <li key={index}>
                    <button
                      onClick={() => navigate(link.href)}
                      className="text-sm text-muted-foreground hover:text-foreground transition-colors duration-200 block"
                      data-editable-href={`companyLink${index}Href`}
                      data-href={link.href}
                    >
                      <span data-editable={`companyLink${index}Label`}>{link.label}</span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Legal Links */}
            <div>
              <h4 className="text-sm font-semibold text-foreground mb-4">
                <span data-editable="legalSectionTitle">{footerConfig.sections.legal.title}</span>
              </h4>
              <ul className="space-y-3">
                {footerConfig.sections.legal.links.map((link, index) => (
                  <li key={index}>
                    <button
                      onClick={() => navigate(link.href)}
                      className="text-sm text-muted-foreground hover:text-foreground transition-colors duration-200 block"
                      data-editable-href={`legalLink${index}Href`}
                      data-href={link.href}
                    >
                      <span data-editable={`legalLink${index}Label`}>{link.label}</span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Footer Bottom */}
        <Separator className="mb-6" />
        <div className="pb-6">
          <div className="flex flex-col sm:flex-row justify-between items-center space-y-4 sm:space-y-0">
            <p className="text-xs text-muted-foreground">
              <span data-editable="copyright">{footerConfig.copyright}</span>
            </p>
            <div className="flex items-center space-x-4">
              <div className="text-xs text-muted-foreground">Made with ❤️ for the future</div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

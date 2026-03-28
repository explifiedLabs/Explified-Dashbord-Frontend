import React from 'react';
import { ArrowRight } from 'lucide-react';
import { BRAND_DARK } from '../../theme/brandColors';

const footerLinks = {
  platform: {
    title: 'Platform',
    links: ['Labs', 'Stream', 'Developer', 'Affiliate', 'Beacon', 'Slides', 'Workflows'],
  },
  products: {
    title: 'Products',
    links: ['Expli', 'Notes', 'Marketplace', 'QuickShot', 'Youtube Summariser'],
  },
  resources: {
    title: 'Resources',
    links: ['Blog', 'Academy', 'Community', 'Events', 'Our Projects'],
  },
  company: {
    title: 'Company',
    links: ['About Us', 'Partners', 'Terms Of Service', 'Privacy Policy', 'Refund Terms'],
  },
};

export default function Footer() {
  return (
    <footer className="border-t border-[#e8eaf2] dark:border-dark-border bg-white dark:bg-dark-card">
      <div className="mx-auto max-w-7xl px-6 py-12">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-5">
          <div className="col-span-2 md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <img 
                src="/logo.png" 
                alt="Explified" 
                className="h-7 w-7 object-contain"
                onError={(e) => {
                  e.target.style.display = 'none';
                }}
              />
              <span className="text-[15px] font-bold text-[#1a1d23] dark:text-dark-text">Explified</span>
            </div>
            <p className="text-[12px] text-[#8a8fa8] dark:text-dark-muted mb-4">
              Technology that moves things forward. Powerful apps, automation and workflows.
            </p>
            <div className="flex items-center gap-2">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 rounded-lg border border-[#e8eaf2] dark:border-dark-border bg-[#fafbfd] dark:bg-dark-bg px-3 py-2 text-[12px] text-[#1a1d23] dark:text-dark-text outline-none focus:border-[#55A0A9]"
              />
              <button
                type="button"
                className="flex h-9 w-9 items-center justify-center rounded-lg text-white transition hover:opacity-90"
                style={{ backgroundColor: BRAND_DARK }}
              >
                <ArrowRight size={14} />
              </button>
            </div>
          </div>

          {Object.entries(footerLinks).map(([key, section]) => (
            <div key={key}>
              <h4 className="mb-3 text-[13px] font-semibold text-[#1a1d23] dark:text-dark-text">{section.title}</h4>
              <ul className="space-y-2">
                {section.links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-[12px] text-[#8a8fa8] dark:text-dark-muted transition hover:text-[#55A0A9]"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-[#e8eaf2] dark:border-dark-border pt-6 md:flex-row">
          <p className="text-[11px] text-[#b0b5c9] dark:text-dark-muted">
            © 2026 Explified. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            <span className="text-[11px] text-[#b0b5c9] dark:text-dark-muted">
              Made with ❤️ by Explified Team
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}

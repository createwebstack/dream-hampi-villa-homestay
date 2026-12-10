import { useState } from 'react';
import { CheckCircle2, Instagram, Facebook, MessageCircle, X } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { NAV_ITEMS, SectionId } from '../../types/navigation';
import { propertyConfig } from '../../config/propertyConfig';

interface FooterProps {
  onScrollToSection: (section: SectionId) => void;
  onBookClick: () => void;
}

export function Footer({ onScrollToSection, onBookClick }: FooterProps) {
  const [checklistOpen, setChecklistOpen] = useState(false);
  const prefersReduced = useReducedMotion();

  const hasWhatsapp = Boolean(propertyConfig.contact.whatsappNumber.trim());
  const whatsappUrl = hasWhatsapp
    ? `https://wa.me/${propertyConfig.contact.whatsappNumber}?text=${encodeURIComponent(
        propertyConfig.contact.whatsappDefaultMessage
      )}`
    : '';

  return (
    <>
      <footer className="bg-[#15251C] text-[#F8F5EF] border-t border-[#D8C5A5]/15">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 py-10">
          <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8 pb-8 border-b border-[#D8C5A5]/15">
            {/* Pure Typography Branding */}
            <div>
              <a
                href="#home"
                onClick={(e) => {
                  e.preventDefault();
                  onScrollToSection('home');
                }}
                className="font-serif text-base sm:text-lg tracking-[0.15em] text-[#F8F5EF] hover:text-[#D8C5A5] transition-colors"
              >
                {propertyConfig.brand.fullName}
              </a>
              <p className="text-xs text-[#D8C5A5]/70 mt-1">{propertyConfig.brand.region}</p>
            </div>

            {/* Clean Single-Page Smooth Scroll Links */}
            <nav aria-label="Footer Navigation" className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-[#D8C5A5]/85">
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    onScrollToSection(item.id);
                  }}
                  className="hover:text-[#F8F5EF] transition-colors whitespace-nowrap"
                >
                  {item.label}
                </a>
              ))}
            </nav>

            {/* Square-Circle Action Icons */}
            <div className="flex items-center gap-3">
              {propertyConfig.social.instagram && (
                <a
                  href={propertyConfig.social.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  className="w-10 h-10 rounded-2xl border border-[#D8C5A5]/30 flex items-center justify-center text-[#D8C5A5] hover:border-[#B99A62] hover:text-[#B99A62] transition-colors"
                >
                  <Instagram className="w-4 h-4" />
                </a>
              )}
              {propertyConfig.social.facebook && (
                <a
                  href={propertyConfig.social.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Facebook"
                  className="w-10 h-10 rounded-2xl border border-[#D8C5A5]/30 flex items-center justify-center text-[#D8C5A5] hover:border-[#B99A62] hover:text-[#B99A62] transition-colors"
                >
                  <Facebook className="w-4 h-4" />
                </a>
              )}
              {hasWhatsapp ? (
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="WhatsApp"
                  className="w-10 h-10 rounded-2xl border border-[#D8C5A5]/30 flex items-center justify-center text-[#D8C5A5] hover:border-[#B99A62] hover:text-[#B99A62] transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                </a>
              ) : (
                <button
                  type="button"
                  onClick={onBookClick}
                  aria-label="Book Your Stay Enquiry"
                  className="w-10 h-10 rounded-2xl border border-[#D8C5A5]/30 flex items-center justify-center text-[#D8C5A5] hover:border-[#B99A62] hover:text-[#B99A62] transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                </button>
              )}
              <button
                type="button"
                onClick={onBookClick}
                className="px-5 py-2.5 rounded-full bg-[#B99A62] text-[#192B21] text-xs font-medium hover:bg-[#D8C5A5] transition-colors whitespace-nowrap"
              >
                Book Your Stay
              </button>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#D8C5A5]/65">
            <p>
              © {new Date().getFullYear()} {propertyConfig.brand.fullName}. All rights reserved.
            </p>
            <button
              type="button"
              onClick={() => setChecklistOpen(true)}
              className="text-[#D8C5A5]/80 hover:text-[#B99A62] underline underline-offset-4 transition-colors"
            >
              Property Setup Checklist
            </button>
          </div>
        </div>
      </footer>

      {/* Owner Setup Checklist Modal */}
      <AnimatePresence>
        {checklistOpen && (
          <motion.div
            initial={prefersReduced ? { opacity: 1 } : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/65 backdrop-blur-xs flex items-center justify-center p-4"
            role="dialog"
            aria-modal="true"
            aria-labelledby="setup-checklist-title"
          >
            <motion.div
              initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 8 }}
              className="bg-[#F8F5EF] text-[#222222] border border-[#D8C5A5] rounded-2xl max-w-xl w-full p-6 sm:p-8 shadow-2xl"
            >
              <div className="flex items-start justify-between gap-4 border-b border-[#D8C5A5]/60 pb-4">
                <div>
                  <p className="text-xs text-[#9B7D48] tracking-wide">
                    Central Configuration Guide
                  </p>
                  <h3 id="setup-checklist-title" className="font-serif text-2xl text-[#233B2D] mt-1">
                    {propertyConfig.brand.fullName} — Setup Notes
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setChecklistOpen(false)}
                  aria-label="Close checklist"
                  className="w-10 h-10 rounded-2xl border border-[#D8C5A5] flex items-center justify-center text-[#52524E] hover:text-[#222222]"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <p className="text-sm text-[#52524E] mt-4 leading-relaxed">
                Add your verified contact details, map embed, and optional booking endpoint inside{' '}
                <code className="text-xs bg-[#EFE9DD] px-1.5 py-0.5 text-[#233B2D] rounded">
                  src/config/propertyConfig.ts
                </code>
                .
              </p>

              <ul className="mt-5 space-y-3">
                {propertyConfig.replacementChecklist.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-sm text-[#222222]">
                    <span className="w-6 h-6 rounded-xl bg-[#EFE9DD] flex items-center justify-center shrink-0 mt-0.5">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#233B2D]" />
                    </span>
                    <span className="leading-relaxed">{item}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-6 pt-4 border-t border-[#D8C5A5]/60 flex justify-end">
                <button
                  type="button"
                  onClick={() => setChecklistOpen(false)}
                  className="px-6 py-2.5 rounded-full bg-[#233B2D] text-[#F8F5EF] text-sm font-medium hover:bg-[#192B21] transition-colors"
                >
                  Close Guide
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

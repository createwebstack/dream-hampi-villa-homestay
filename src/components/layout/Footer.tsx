
import { Instagram, Facebook, MessageCircle } from 'lucide-react';
import { NAV_ITEMS, SectionId } from '../../types/navigation';
import { propertyConfig } from '../../config/propertyConfig';

interface FooterProps {
  onScrollToSection: (section: SectionId) => void;
  onBookClick: () => void;
}

export function Footer({ onScrollToSection, onBookClick }: FooterProps) {
  const hasWhatsapp = Boolean(propertyConfig.contact.whatsappNumber.trim());

  const whatsappUrl = hasWhatsapp
    ? `https://wa.me/${propertyConfig.contact.whatsappNumber}?text=${encodeURIComponent(
        propertyConfig.contact.whatsappDefaultMessage
      )}`
    : '';

  return (
    <footer className="bg-[#15251C] text-[#F8F5EF] border-t border-[#D8C5A5]/15">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-10">
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8 pb-8 border-b border-[#D8C5A5]/15">

          {/* Property Branding */}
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
            <p className="text-xs text-[#D8C5A5]/70 mt-1">
              {propertyConfig.brand.region}
            </p>
          </div>

          {/* Footer Navigation */}
          <nav
            aria-label="Footer Navigation"
            className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-[#D8C5A5]/85"
          >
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

          {/* Social & Booking Actions */}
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

        {/* Copyright & Agency Credit */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#D8C5A5]/65">

          <p className="text-center sm:text-left">
            © {new Date().getFullYear()} {propertyConfig.brand.fullName}. All rights reserved.
          </p>

          <p className="text-center">
            Designed & Developed by{' '}
            <a
              href="https://createwebstack.github.io/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Visit Create Webstack website"
              className="inline-block text-[#D8C5A5] font-semibold tracking-[0.08em] hover:text-[#F8F5EF] transition-colors duration-300 underline underline-offset-4 decoration-[#B99A62]/60 hover:decoration-[#F8F5EF]"
            >
              CREATE WEBSTACK
            </a>
          </p>

        </div>
      </div>
    </footer>
  );
}

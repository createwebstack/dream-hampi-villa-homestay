import { FormEvent, useEffect, useState } from 'react';
import { CheckCircle2, Copy, MessageCircle } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { propertyConfig } from '../../config/propertyConfig';

interface BookingEnquiryFormProps {
  preselectedRoom?: string;
}

interface FormState {
  guestName: string;
  phone: string;
  checkIn: string;
  checkOut: string;
  guests: string;
  roomPreference: string;
  message: string;
}

interface FormErrors {
  guestName?: string;
  phone?: string;
  checkIn?: string;
  checkOut?: string;
  guests?: string;
  message?: string;
}

export function BookingEnquiryForm({ preselectedRoom }: BookingEnquiryFormProps) {
  const prefersReduced = useReducedMotion();

  const [form, setForm] = useState<FormState>({
    guestName: '',
    phone: '',
    checkIn: '',
    checkOut: '',
    guests: '2',
    roomPreference: preselectedRoom || 'Any Available Room',
    message: '',
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedSummary, setSubmittedSummary] = useState('');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (preselectedRoom) {
      setForm((prev) => ({ ...prev, roomPreference: preselectedRoom }));
    }
  }, [preselectedRoom]);

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (form.guestName.trim().length < 2) {
      next.guestName = 'Please enter your full name.';
    }
    const phoneDigits = form.phone.replace(/\D/g, '');
    if (phoneDigits.length < 7 || phoneDigits.length > 15) {
      next.phone = 'Please enter a valid phone or WhatsApp number.';
    }
    if (!form.checkIn) {
      next.checkIn = 'Select a check-in date.';
    }
    if (!form.checkOut) {
      next.checkOut = 'Select a check-out date.';
    } else if (form.checkIn && form.checkOut <= form.checkIn) {
      next.checkOut = 'Check-out must be after check-in.';
    }
    const guestCount = Number(form.guests);
    if (!Number.isFinite(guestCount) || guestCount < 1 || guestCount > 20) {
      next.guests = 'Enter between 1 and 20 guests.';
    }
    if (form.message.trim().length > 0 && form.message.trim().length < 5) {
      next.message = 'Please add a short note or leave blank.';
    }
    return next;
  };

  const buildSummaryText = () => {
    return [
      `*Booking Enquiry — ${propertyConfig.brand.fullName}*`,
      `Guest Name: ${form.guestName.trim()}`,
      `Phone: ${form.phone.trim()}`,
      `Room Selection: ${form.roomPreference}`,
      `Check-in Date: ${form.checkIn}`,
      `Check-out Date: ${form.checkOut}`,
      `Number of Guests: ${form.guests}`,
      form.message.trim() ? `Message / Special Requests: ${form.message.trim()}` : '',
    ]
      .filter(Boolean)
      .join('\n');
  };

  const getWhatsAppUrl = (summary: string) => {
    const digits = propertyConfig.contact.whatsappNumber.replace(/\D/g, '');
    const encoded = encodeURIComponent(summary);
    return digits ? `https://wa.me/${digits}?text=${encoded}` : `https://wa.me/?text=${encoded}`;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    const summary = buildSummaryText();
    setSubmittedSummary(summary);

    const waUrl = getWhatsAppUrl(summary);
    const link = document.createElement('a');
    link.href = waUrl;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleCopy = async () => {
    if (!submittedSummary) return;
    try {
      await navigator.clipboard.writeText(submittedSummary);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const todayIso = new Date().toISOString().split('T')[0];

  return (
    <div className="relative bg-gradient-to-br from-[#1C3125] via-[#182B20] to-[#122018] text-[#F8F5EF] border border-[#D4A95B]/45 rounded-2xl p-6 sm:p-8 lg:p-10 shadow-[0_24px_60px_-15px_rgba(18,32,24,0.5)] overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-24 w-64 h-64 rounded-full bg-[#D4A95B]/12 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -left-24 w-64 h-64 rounded-full bg-[#4E8E68]/20 blur-3xl"
      />

      <div className="relative z-10 border-b border-[#D8C5A5]/20 pb-5 mb-7">
        <p className="text-xs sm:text-sm font-bold text-[#D4A95B] tracking-[0.14em] uppercase">
          {propertyConfig.brand.fullName}
        </p>
        <h2 className="font-serif text-3xl text-[#F8F5EF] mt-1.5">
          Request Dates &amp; Availability
        </h2>
        <p className="text-sm text-[#D8C5A5]/85 mt-2 leading-relaxed">
          Enter your travel dates and guest count below to send your enquiry straight to WhatsApp.
        </p>
      </div>

      <form onSubmit={handleSubmit} noValidate className="relative z-10 space-y-5">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div>
            <label htmlFor="guestName" className="block text-xs font-medium text-[#D8C5A5] mb-1.5">
              Guest Name *
            </label>
            <input
              id="guestName"
              name="guestName"
              type="text"
              value={form.guestName}
              onChange={(e) => setForm({ ...form, guestName: e.target.value })}
              placeholder="Your full name"
              className="w-full bg-[#F8F5EF] border border-[#D8C5A5] rounded-xl px-4 py-3 text-sm text-[#222222] placeholder:text-[#52524E]/60 focus:outline-none focus:ring-2 focus:ring-[#D4A95B]"
            />
            {errors.guestName && (
              <p className="text-xs text-[#F5A89A] mt-1">{errors.guestName}</p>
            )}
          </div>

          <div>
            <label htmlFor="phone" className="block text-xs font-medium text-[#D8C5A5] mb-1.5">
              Phone / WhatsApp Number *
            </label>
            <input
              id="phone"
              name="phone"
              type="tel"
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
              placeholder="Enter mobile number"
              className="w-full bg-[#F8F5EF] border border-[#D8C5A5] rounded-xl px-4 py-3 text-sm text-[#222222] placeholder:text-[#52524E]/60 focus:outline-none focus:ring-2 focus:ring-[#D4A95B]"
            />
            {errors.phone && <p className="text-xs text-[#F5A89A] mt-1">{errors.phone}</p>}
          </div>
        </div>

        <div>
          <label htmlFor="roomPreference" className="block text-xs font-medium text-[#D8C5A5] mb-1.5">
            Room Selection
          </label>
          <select
            id="roomPreference"
            name="roomPreference"
            value={form.roomPreference}
            onChange={(e) => setForm({ ...form, roomPreference: e.target.value })}
            className="w-full bg-[#F8F5EF] border border-[#D8C5A5] rounded-xl px-4 py-3 text-sm text-[#222222] focus:outline-none focus:ring-2 focus:ring-[#D4A95B]"
          >
            <option value="Any Available Room">Any Available Room</option>
            {propertyConfig.roomsSection.items.map((room) => (
              <option key={room.id} value={room.label}>
                {room.label}
              </option>
            ))}
          </select>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
          <div>
            <label htmlFor="checkIn" className="block text-xs font-medium text-[#D8C5A5] mb-1.5">
              Check-in Date *
            </label>
            <input
              id="checkIn"
              name="checkIn"
              type="date"
              min={todayIso}
              value={form.checkIn}
              onChange={(e) => setForm({ ...form, checkIn: e.target.value })}
              className="w-full bg-[#F8F5EF] border border-[#D8C5A5] rounded-xl px-4 py-3 text-sm text-[#222222] tabular-nums focus:outline-none focus:ring-2 focus:ring-[#D4A95B]"
            />
            {errors.checkIn && <p className="text-xs text-[#F5A89A] mt-1">{errors.checkIn}</p>}
          </div>

          <div>
            <label htmlFor="checkOut" className="block text-xs font-medium text-[#D8C5A5] mb-1.5">
              Check-out Date *
            </label>
            <input
              id="checkOut"
              name="checkOut"
              type="date"
              min={form.checkIn || todayIso}
              value={form.checkOut}
              onChange={(e) => setForm({ ...form, checkOut: e.target.value })}
              className="w-full bg-[#F8F5EF] border border-[#D8C5A5] rounded-xl px-4 py-3 text-sm text-[#222222] tabular-nums focus:outline-none focus:ring-2 focus:ring-[#D4A95B]"
            />
            {errors.checkOut && <p className="text-xs text-[#F5A89A] mt-1">{errors.checkOut}</p>}
          </div>

          <div>
            <label htmlFor="guests" className="block text-xs font-medium text-[#D8C5A5] mb-1.5">
              Number of Guests *
            </label>
            <input
              id="guests"
              name="guests"
              type="number"
              min={1}
              max={20}
              value={form.guests}
              onChange={(e) => setForm({ ...form, guests: e.target.value })}
              className="w-full bg-[#F8F5EF] border border-[#D8C5A5] rounded-xl px-4 py-3 text-sm text-[#222222] tabular-nums focus:outline-none focus:ring-2 focus:ring-[#D4A95B]"
            />
            {errors.guests && <p className="text-xs text-[#F5A89A] mt-1">{errors.guests}</p>}
          </div>
        </div>

        <div>
          <label htmlFor="message" className="block text-xs font-medium text-[#D8C5A5] mb-1.5">
            Message or Special Requests
          </label>
          <textarea
            id="message"
            name="message"
            rows={3}
            value={form.message}
            onChange={(e) => setForm({ ...form, message: e.target.value })}
            placeholder="Share arrival timing or questions about your stay..."
            className="w-full bg-[#F8F5EF] border border-[#D8C5A5] rounded-xl px-4 py-3 text-sm text-[#222222] placeholder:text-[#52524E]/60 focus:outline-none focus:ring-2 focus:ring-[#D4A95B]"
          />
          {errors.message && <p className="text-xs text-[#F5A89A] mt-1">{errors.message}</p>}
        </div>

        <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
          <motion.button
            type="submit"
            whileHover={prefersReduced ? undefined : { y: -2, scale: 1.01 }}
            whileTap={prefersReduced ? undefined : { scale: 0.98 }}
            className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-full bg-gradient-to-r from-[#C89B54] via-[#DEB978] to-[#C89B54] text-[#14231A] text-sm font-semibold tracking-wide hover:brightness-110 transition-all shadow-[0_12px_28px_-8px_rgba(212,169,91,0.5)]"
          >
            <MessageCircle className="w-4 h-4" />
            <span>Send Booking Enquiry on WhatsApp</span>
          </motion.button>

          {propertyConfig.booking.externalBookingUrl && (
            <a
              href={propertyConfig.booking.externalBookingUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs font-medium text-[#D8C5A5] underline underline-offset-4 hover:text-[#F8F5EF] text-center"
            >
              Or reserve via booking portal
            </a>
          )}
        </div>
      </form>

      {submittedSummary && (
        <div
          role="status"
          className="relative z-10 mt-6 p-5 bg-[#F8F5EF] border border-[#D4A95B] rounded-2xl text-[#222222] space-y-4"
        >
          <div className="flex items-start gap-2.5">
            <CheckCircle2 className="w-5 h-5 text-[#233B2D] shrink-0 mt-0.5" />
            <div className="min-w-0 flex-1">
              <h3 className="font-serif text-xl text-[#233B2D]">
                Ready for WhatsApp
              </h3>
              <pre className="mt-2 p-3.5 rounded-xl bg-[#EFE9DD] text-xs text-[#222222] whitespace-pre-wrap font-sans leading-relaxed border border-[#D8C5A5]/70">
                {submittedSummary}
              </pre>
            </div>
          </div>

          <div className="flex flex-wrap gap-3">
            <a
              href={getWhatsAppUrl(submittedSummary)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#233B2D] text-[#F8F5EF] text-xs font-medium hover:bg-[#192B21] transition-colors"
            >
              <MessageCircle className="w-4 h-4 text-[#D4A95B]" />
              Open WhatsApp Message
            </a>
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full border border-[#D8C5A5] text-[#52524E] text-xs font-medium hover:text-[#222222] transition-colors"
            >
              <Copy className="w-3.5 h-3.5" />
              {copied ? 'Copied Text' : 'Copy Message'}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

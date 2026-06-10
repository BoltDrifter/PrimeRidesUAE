export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer id="about" className="bg-[#1a1a1a] text-white">
      {/* Main Footer */}
      <div className="container-premium py-16 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-white/10 rounded-sm flex items-center justify-center">
                <span className="text-xs font-bold text-[#d4af37] tracking-widest">PR</span>
              </div>
              <div>
                <span className="font-montserrat font-bold text-base text-white">Prime Rides</span>
                <span className="block text-[10px] text-white/50 tracking-wider uppercase">Cars Trading LLC</span>
              </div>
            </div>
            <p className="text-sm text-white/60 leading-relaxed mb-5">
              Dubai&apos;s most trusted pre-owned luxury car dealership. 
              Hand-picked quality cars with seamless loan processing 
              and transparent dealings.
            </p>
            {/* Trust Badge */}
            <div className="inline-flex items-center gap-2 px-3 py-2 rounded-sm bg-white/5 border border-white/10">
              <span className="text-[#d4af37] text-sm">★</span>
              <span className="text-xs text-white/70">5.0 · 47 Verified Reviews</span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-label-caps text-white/50 mb-5">Quick Links</h4>
            <ul className="space-y-3">
              {[
                { label: "Inventory", href: "/inventory" },
                { label: "Financing", href: "#financing" },
                { label: "Testimonials", href: "#testimonials" },
                { label: "About Us", href: "#about" },
              ].map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-sm text-white/70 hover:text-white transition-colors inline-flex items-center gap-1.5 group"
                  >
                    <span className="w-0 group-hover:w-3 h-[1px] bg-[#d4af37] transition-all duration-300" />
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-label-caps text-white/50 mb-5">Contact</h4>
            <ul className="space-y-4">
              <li>
                <a
                  href="tel:+971585040890"
                  className="text-sm text-white/70 hover:text-white transition-colors"
                >
                  <span className="block text-xs text-white/40 mb-1">Phone</span>
                  058 504 0890
                </a>
              </li>
              <li>
                <a
                  href="https://wa.me/971585040890"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-white/70 hover:text-white transition-colors"
                >
                  <span className="block text-xs text-white/40 mb-1">WhatsApp</span>
                  +971 58 504 0890
                </a>
              </li>
              <li>
                <a
                  href="https://maps.google.com/?q=Prime+Rides+Al+Qusais+Industrial+First+Dubai"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-white/70 hover:text-white transition-colors"
                >
                  <span className="block text-xs text-white/40 mb-1">Location</span>
                  Al Qusais Industrial First
                  <br />
                  Dubai, UAE
                </a>
              </li>
            </ul>
          </div>

          {/* Business Hours */}
          <div>
            <h4 className="text-label-caps text-white/50 mb-5">Business Hours</h4>
            <div className="space-y-3">
              {[
                { day: "Sat - Thu", hours: "9:00 AM - 9:30 PM" },
                { day: "Friday", hours: "2:00 PM - 9:30 PM" },
              ].map((schedule) => (
                <div key={schedule.day}>
                  <p className="text-xs text-white/40">{schedule.day}</p>
                  <p className="text-sm text-white/80 font-medium">{schedule.hours}</p>
                </div>
              ))}
              <div className="pt-2">
                <a
                  href="https://maps.google.com/?q=Prime+Rides+Al+Qusais+Industrial+First+Dubai"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-xs text-[#d4af37] hover:text-[#e8c94a] transition-colors"
                >
                  <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  Get Directions
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="container-premium py-5">
          <div className="flex flex-col md:flex-row items-center justify-between gap-3">
            <p className="text-xs text-white/40">
              © {currentYear} Prime Rides Cars Trading LLC. All rights reserved.
            </p>
            <div className="flex items-center gap-4">
              <span className="text-[10px] text-white/30 tracking-wider uppercase">
                Trade License: Dubai Economy
              </span>
              <span className="text-white/20">|</span>
              <span className="text-[10px] text-white/30 tracking-wider uppercase">
                Est. 2020
              </span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

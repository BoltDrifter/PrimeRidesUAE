"use client";

import { useState } from "react";

interface LeadFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  vehicleName?: string;
  vehiclePrice?: number;
  monthlyPayment?: number;
  downPayment?: number;
  tenure?: number;
}

export default function LeadFormModal({
  isOpen,
  onClose,
  vehicleName,
  vehiclePrice,
  monthlyPayment,
  downPayment,
  tenure,
}: LeadFormModalProps) {
  const [submitted, setSubmitted] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const name = formData.get("name") as string;
    const phone = formData.get("phone") as string;
    const salary = formData.get("salary") as string;

    let message = `Hi Prime Rides, I would like to check my loan approval eligibility.`;
    if (vehicleName) message += `\nVehicle: ${vehicleName}`;
    if (vehiclePrice) message += `\nPrice: AED ${vehiclePrice.toLocaleString("en-AE")}`;
    if (monthlyPayment) message += `\nEst. Monthly Payment: AED ${Math.round(monthlyPayment).toLocaleString("en-AE")}`;
    if (downPayment) message += `\nDown Payment: ${downPayment}%`;
    if (tenure) message += `\nTenure: ${tenure} months`;
    message += `\n\nMy Details:\nName: ${name}\nPhone: ${phone}\nMonthly Salary: ${salary}`;

    setSubmitted(true);
    window.open(
      `https://wa.me/971585040890?text=${encodeURIComponent(message)}`,
      "_blank"
    );
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="relative bg-white dark:bg-[#1c1b1b] rounded-lg w-full max-w-md p-6 md:p-8 shadow-ambient animate-scale-in">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 w-8 h-8 rounded-full flex items-center justify-center text-[#444748] dark:text-[#c4c7c7] hover:bg-[#f8f9fa] dark:hover:bg-[#212020] transition-colors"
          aria-label="Close"
        >
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        {!submitted ? (
          <>
            <div className="mb-6">
              <p className="text-label-caps text-[#d4af37] mb-1">Pre-Approval</p>
              <h3 className="text-headline-md text-[#1a1a1a] dark:text-white mb-2">
                Check Loan Approval Eligibility
              </h3>
              <p className="text-sm text-[#444748] dark:text-[#c4c7c7]">
                Fill in your details and our finance team will get back to you on WhatsApp.
              </p>
              {monthlyPayment && (
                <div className="mt-3 p-3 bg-[#f8f9fa] dark:bg-[#212020] rounded-sm border border-[#d4af37]/10">
                  <span className="text-xs text-[#444748] dark:text-[#c4c7c7]">Estimated Monthly Payment</span>
                  <p className="text-headline-md text-[#d4af37]">
                    AED {Math.round(monthlyPayment).toLocaleString("en-AE")}
                    <span className="text-sm text-[#444748] font-normal"> /mo</span>
                  </p>
                </div>
              )}
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-medium text-[#444748] dark:text-[#c4c7c7] mb-1.5">
                  Full Name
                </label>
                <input
                  type="text"
                  name="name"
                  id="lead-name"
                  required
                  placeholder="Enter your full name"
                  className="w-full px-4 py-2.5 rounded-sm border border-[#e5e2e1] dark:border-[#444748] bg-white dark:bg-[#2b2a2a] text-sm text-[#1a1a1a] dark:text-white focus:border-[#d4af37] focus:ring-1 focus:ring-[#d4af37] outline-none transition-colors"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-[#444748] dark:text-[#c4c7c7] mb-1.5">
                  Phone Number
                </label>
                <input
                  type="tel"
                  name="phone"
                  id="lead-phone"
                  required
                  placeholder="e.g., 05X XXX XXXX"
                  className="w-full px-4 py-2.5 rounded-sm border border-[#e5e2e1] dark:border-[#444748] bg-white dark:bg-[#2b2a2a] text-sm text-[#1a1a1a] dark:text-white focus:border-[#d4af37] focus:ring-1 focus:ring-[#d4af37] outline-none transition-colors"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-[#444748] dark:text-[#c4c7c7] mb-1.5">
                  Monthly Salary Bracket
                </label>
                <select
                  name="salary"
                  id="lead-salary"
                  required
                  className="w-full px-4 py-2.5 rounded-sm border border-[#e5e2e1] dark:border-[#444748] bg-white dark:bg-[#2b2a2a] text-sm text-[#444748] dark:text-[#c4c7c7] focus:border-[#d4af37] focus:ring-1 focus:ring-[#d4af37] outline-none transition-colors"
                >
                  <option value="">Select salary bracket</option>
                  <option value="5,000 - 10,000 AED">5,000 - 10,000 AED</option>
                  <option value="10,000 - 15,000 AED">10,000 - 15,000 AED</option>
                  <option value="15,000 - 20,000 AED">15,000 - 20,000 AED</option>
                  <option value="20,000 - 30,000 AED">20,000 - 30,000 AED</option>
                  <option value="30,000+ AED">30,000+ AED</option>
                </select>
              </div>
              <button
                type="submit"
                className="btn-gold w-full py-3 rounded-sm text-button mt-2"
              >
                Submit & Connect on WhatsApp
              </button>
              <p className="text-[10px] text-[#444748] dark:text-[#c4c7c7] text-center">
                By submitting, you agree to be contacted via WhatsApp regarding your inquiry.
              </p>
            </form>
          </>
        ) : (
          <div className="text-center py-8">
            <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-green-50 dark:bg-green-900/30 flex items-center justify-center">
              <svg className="w-8 h-8 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h3 className="text-headline-md text-[#1a1a1a] dark:text-white mb-2">Thank You!</h3>
            <p className="text-sm text-[#444748] dark:text-[#c4c7c7]">
              Your inquiry has been submitted. Our team will contact you on WhatsApp shortly.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

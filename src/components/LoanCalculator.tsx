"use client";

import { useState, useCallback } from "react";
import { formatPrice } from "@/lib/vehicles";

interface LoanCalculatorProps {
  vehiclePrice?: number;
  vehicleName?: string;
}

export default function LoanCalculator({ vehiclePrice: initialPrice = 350000, vehicleName }: LoanCalculatorProps) {
  const [vehiclePrice, setVehiclePrice] = useState(initialPrice);
  const [editingPrice, setEditingPrice] = useState(false);
  const [priceInput, setPriceInput] = useState(String(initialPrice));
  const [downPaymentPercent, setDownPaymentPercent] = useState(20);
  const [tenure, setTenure] = useState(36);
  const [interestRate, setInterestRate] = useState(3.5);
  const [showLeadForm, setShowLeadForm] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({ name: "", phone: "", salary: "" });

  const calculateMonthlyPayment = useCallback(() => {
    const principal = vehiclePrice * (1 - downPaymentPercent / 100);
    const monthlyRate = interestRate / 100 / 12;
    const numPayments = tenure;
    if (monthlyRate === 0) return principal / numPayments;
    const payment =
      (principal * (monthlyRate * Math.pow(1 + monthlyRate, numPayments))) /
      (Math.pow(1 + monthlyRate, numPayments) - 1);
    return payment;
  }, [vehiclePrice, downPaymentPercent, tenure, interestRate]);

  const monthlyPayment = calculateMonthlyPayment();
  const downPaymentAmount = vehiclePrice * (downPaymentPercent / 100);
  const loanAmount = vehiclePrice - downPaymentAmount;

  const tenureOptions = [12, 24, 36, 48, 60];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    const message = `Hi Prime Rides, I am interested in financing for ${vehicleName ? `the ${vehicleName}` : "a vehicle"} (AED ${formatPrice(vehiclePrice)}). My details: Name: ${formData.name}, Phone: ${formData.phone}, Monthly Salary: ${formData.salary}. Please assist with the loan pre-approval process.`;
    window.open(`https://wa.me/971585040890?text=${encodeURIComponent(message)}`, "_blank");
  };

  return (
    <div className="bg-white dark:bg-[#1c1b1b] rounded-lg border border-[#d4af37]/20 p-6 md:p-8 transition-colors duration-300">
      <div className="mb-6">
        <p className="text-label-caps text-[#d4af37] mb-1">Finance Calculator</p>
        <h3 className="text-headline-md text-[#1a1a1a] dark:text-white">Estimate Your Monthly Payment</h3>
        {vehicleName && (
          <p className="text-sm text-[#444748] dark:text-[#c4c7c7] mt-1">{vehicleName}</p>
        )}
      </div>

      {/* Vehicle Price Display */}
      <div className="mb-6 pb-6 border-b border-[#e5e2e1] dark:border-[#444748]">
        <p className="text-label-caps text-[#444748] dark:text-[#c4c7c7] mb-1">Vehicle Price</p>
        {editingPrice ? (
          <div className="flex items-center gap-2">
            <span className="text-sm text-[#444748] dark:text-[#c4c7c7]">AED</span>
            <input
              type="number"
              value={priceInput}
              onChange={(e) => setPriceInput(e.target.value)}
              onBlur={() => {
                const val = Number(priceInput);
                if (val > 0) {
                  setVehiclePrice(val);
                } else {
                  setPriceInput(String(vehiclePrice));
                }
                setEditingPrice(false);
              }}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  (e.target as HTMLInputElement).blur();
                }
                if (e.key === "Escape") {
                  setPriceInput(String(vehiclePrice));
                  setEditingPrice(false);
                }
              }}
              className="w-40 px-3 py-1.5 rounded-sm border border-[#d4af37] text-headline-xl text-[#1a1a1a] dark:text-white bg-transparent outline-none"
              autoFocus
            />
          </div>
        ) : (
          <button
            onClick={() => {
              setPriceInput(String(vehiclePrice));
              setEditingPrice(true);
            }}
            className="group flex items-center gap-2 text-headline-xl text-[#1a1a1a] dark:text-white hover:text-[#d4af37] dark:hover:text-[#d4af37] transition-colors"
          >
            <span>{formatPrice(vehiclePrice)}</span>
            <svg
              className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity text-[#444748] dark:text-[#c4c7c7]"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
            </svg>
          </button>
        )}
      </div>

      {/* Down Payment */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-2">
          <label className="text-sm font-medium text-[#1a1a1a] dark:text-[#e5e2e1]">Down Payment</label>
          <span className="text-sm font-semibold text-[#1a1a1a] dark:text-[#e5e2e1]">{downPaymentPercent}%</span>
        </div>
        <input
          type="range"
          min={0}
          max={50}
          step={5}
          value={downPaymentPercent}
          onChange={(e) => setDownPaymentPercent(Number(e.target.value))}
          className="gold-slider w-full"
        />
        <div className="flex justify-between text-xs text-[#444748] dark:text-[#c4c7c7] mt-1">
          <span>0%</span>
          <span className="font-medium">{formatPrice(downPaymentAmount)}</span>
          <span>50%</span>
        </div>
      </div>

      {/* Loan Tenure */}
      <div className="mb-6">
        <p className="text-sm font-medium text-[#1a1a1a] dark:text-[#e5e2e1] mb-2">Loan Tenure</p>
        <div className="flex gap-2">
          {tenureOptions.map((opt) => (
            <button
              key={opt}
              onClick={() => setTenure(opt)}
              className={`flex-1 py-2 rounded-sm text-xs font-medium border transition-colors ${
                tenure === opt
                  ? "bg-[#1a1a1a] dark:bg-[#e5e2e1] text-white dark:text-[#1a1a1a] border-[#1a1a1a] dark:border-[#e5e2e1]"
                  : "bg-white dark:bg-[#2b2a2a] text-[#444748] dark:text-[#c4c7c7] border-[#e5e2e1] dark:border-[#444748] hover:border-[#1a1a1a] dark:hover:border-[#e5e2e1]"
              }`}
            >
              {opt} mo
            </button>
          ))}
        </div>
      </div>

      {/* Interest Rate */}
      <div className="mb-6">
        <label className="text-sm font-medium text-[#1a1a1a] dark:text-[#e5e2e1] mb-2 block">
          Interest Rate (% p.a.)
        </label>
        <div className="relative">
          <input
            type="number"
            value={interestRate}
            onChange={(e) => setInterestRate(Number(e.target.value))}
            step={0.1}
            min={0}
            max={20}
            className="w-full px-4 py-2.5 rounded-sm border border-[#e5e2e1] dark:border-[#444748] text-sm text-[#1a1a1a] dark:text-white bg-white dark:bg-[#2b2a2a] focus:border-[#d4af37] focus:ring-1 focus:ring-[#d4af37] outline-none transition-colors"
          />
          <span className="absolute right-3 top-1/2 -translate-y-1/2 text-sm text-[#444748] dark:text-[#c4c7c7]">%</span>
        </div>
      </div>

      {/* Result */}
      <div className="bg-[#f8f9fa] dark:bg-[#212020] rounded-sm p-5 mb-6 border border-[#d4af37]/10">
        <p className="text-label-caps text-[#444748] dark:text-[#c4c7c7] mb-1">Estimated Monthly Payment</p>
        <p className="text-display-lg text-[#d4af37]">
          {formatPrice(Math.round(monthlyPayment))}
          <span className="text-base text-[#444748] dark:text-[#c4c7c7] font-normal font-inter"> /mo</span>
        </p>
        <div className="flex justify-between text-xs text-[#444748] dark:text-[#c4c7c7] mt-3 pt-3 border-t border-[#e5e2e1] dark:border-[#444748]">
          <span>Loan Amount: {formatPrice(Math.round(loanAmount))}</span>
          <span>Total Interest: {formatPrice(Math.round(monthlyPayment * tenure - loanAmount))}</span>
        </div>
      </div>

      {/* CTA */}
      {!showLeadForm ? (
        <button
          onClick={() => setShowLeadForm(true)}
          className="btn-gold w-full py-3.5 rounded-sm text-button flex items-center justify-center gap-2"
        >
          Check Loan Approval Eligibility
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
          </svg>
        </button>
      ) : submitted ? (
        <div className="bg-green-50 dark:bg-green-900/30 rounded-sm p-4 text-center border border-green-200 dark:border-green-800">
          <p className="text-sm font-medium text-green-800">
            ✅ Thank you! Your inquiry has been sent.
          </p>
          <p className="text-xs text-green-600 mt-1">
            Our team will message you on WhatsApp shortly.
          </p>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-3 animate-fade-in">
          <input
            type="text"
            placeholder="Your Full Name"
            required
            value={formData.name}
            onChange={(e) => setFormData((p) => ({ ...p, name: e.target.value }))}
            className="w-full px-4 py-2.5 rounded-sm border border-[#e5e2e1] dark:border-[#444748] bg-white dark:bg-[#2b2a2a] text-sm text-[#1a1a1a] dark:text-white focus:border-[#d4af37] focus:ring-1 focus:ring-[#d4af37] outline-none transition-colors"
          />
          <input
            type="tel"
            placeholder="Phone Number (e.g., 05X XXX XXXX)"
            required
            value={formData.phone}
            onChange={(e) => setFormData((p) => ({ ...p, phone: e.target.value }))}
            className="w-full px-4 py-2.5 rounded-sm border border-[#e5e2e1] dark:border-[#444748] bg-white dark:bg-[#2b2a2a] text-sm text-[#1a1a1a] dark:text-white focus:border-[#d4af37] focus:ring-1 focus:ring-[#d4af37] outline-none transition-colors"
          />
          <select
            required
            value={formData.salary}
            onChange={(e) => setFormData((p) => ({ ...p, salary: e.target.value }))}
            className="w-full px-4 py-2.5 rounded-sm border border-[#e5e2e1] dark:border-[#444748] bg-white dark:bg-[#2b2a2a] text-sm text-[#444748] dark:text-[#c4c7c7] focus:border-[#d4af37] focus:ring-1 focus:ring-[#d4af37] outline-none transition-colors"
          >
            <option value="">Select Monthly Salary Bracket</option>
            <option value="5,000 - 10,000 AED">5,000 - 10,000 AED</option>
            <option value="10,000 - 15,000 AED">10,000 - 15,000 AED</option>
            <option value="15,000 - 20,000 AED">15,000 - 20,000 AED</option>
            <option value="20,000 - 30,000 AED">20,000 - 30,000 AED</option>
            <option value="30,000+ AED">30,000+ AED</option>
          </select>
          <button
            type="submit"
            className="btn-gold w-full py-3 rounded-sm text-button"
          >
            Submit & Connect on WhatsApp
          </button>
          <button
            type="button"
            onClick={() => setShowLeadForm(false)}
            className="w-full py-2 text-xs text-[#444748] dark:text-[#c4c7c7] hover:text-[#1a1a1a] dark:hover:text-white transition-colors"
          >
            Cancel
          </button>
        </form>
      )}
    </div>
  );
}

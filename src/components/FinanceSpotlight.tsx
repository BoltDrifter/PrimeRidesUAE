import Link from "next/link";
import LoanCalculator from "./LoanCalculator";

export default function FinanceSpotlight() {
  const steps = [
    {
      number: "01",
      title: "Choose Your Vehicle",
      description:
        "Browse our hand-selected inventory and find the perfect car that matches your preferences and budget.",
    },
    {
      number: "02",
      title: "Calculate Your Payment",
      description:
        "Use our interactive calculator to estimate your monthly installments with your preferred down payment and tenure.",
    },
    {
      number: "03",
      title: "Get Pre-Approved",
      description:
        "Submit your details and our team will handle all the paperwork with UAE banks for a seamless approval process.",
    },
  ];

  return (
    <section id="financing" className="section-gap bg-white dark:bg-[#1c1b1b]">
      <div className="container-premium">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-14 md:mb-20">
          <p className="text-label-caps text-[#d4af37] mb-3">Financing Made Simple</p>
          <h2 className="text-headline-xl text-[#1a1a1a] dark:text-white mb-4">
            Drive Now, Pay Later
          </h2>                      <p className="text-body-md text-[#444748] dark:text-[#c4c7c7]">
            We handle the paperwork and guide you through every step of the auto loan process.
            Get pre-approved in minutes, not days.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-start">
          {/* Left - 3-Step Process */}
          <div>
            <div className="space-y-8 md:space-y-10">
              {steps.map((step) => (
                <div key={step.number} className="group">
                  <div className="flex items-start gap-5 md:gap-6">
                    <div className="flex-shrink-0 w-12 h-12 md:w-14 md:h-14 rounded-sm bg-[#f8f9fa] dark:bg-[#212020] flex items-center justify-center group-hover:bg-[#d4af37]/10 transition-colors duration-300">
                      <span className="text-headline-md text-[#d4af37] font-bold">
                        {step.number}
                      </span>
                    </div>
                    <div className="pt-1">
                      <h3 className="text-headline-md text-[#1a1a1a] dark:text-white mb-2">
                        {step.title}
                      </h3>
                      <p className="text-body-md text-[#444748] dark:text-[#c4c7c7]">
                        {step.description}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Docs Required */}
            <div className="mt-10 p-6 bg-[#f8f9fa] dark:bg-[#212020] rounded-lg border border-[#e5e2e1] dark:border-[#444748]">
              <h4 className="text-sm font-semibold text-[#1a1a1a] dark:text-white mb-3">
                Required Documents
              </h4>
              <ul className="space-y-2">
                {[
                  "Valid Emirates ID (Original + Copy)",
                  "Passport Copy with Valid Visa Page",
                  "Latest Salary Certificate (3 months)",
                  "Bank Statements (3-6 months)",
                  "Tenancy Contract (DEWA Bill)",
                ].map((doc) => (
                  <li
                    key={doc}
                    className="flex items-center gap-2.5 text-sm text-[#444748] dark:text-[#c4c7c7]"
                  >
                    <svg
                      className="w-4 h-4 text-[#d4af37] flex-shrink-0"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={2}
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                      />
                    </svg>
                    {doc}
                  </li>
                ))}
              </ul>
            </div>

            {/* Trust Note */}
            <div className="mt-6 flex items-center gap-3 p-4 rounded-sm border border-[#d4af37]/20 bg-[#fdf8f8] dark:bg-[#1c1b1b]">
              <div className="flex-shrink-0 w-10 h-10 rounded-full bg-[#d4af37]/10 flex items-center justify-center">
                <span className="text-lg">🤝</span>
              </div>
              <div>
                <p className="text-xs font-semibold text-[#1a1a1a] dark:text-white">
                  Partnered with Top UAE Banks
                </p>
                <p className="text-[11px] text-[#444748] dark:text-[#c4c7c7]">
                  We work with ENBD, ADCB, FAB, and RAKBANK for the best rates.
                </p>
              </div>
            </div>

            <div className="mt-6">
              <Link
                href="/inventory"
                className="btn-secondary inline-flex items-center gap-2 px-6 py-3 rounded-sm text-button"
              >
                Browse Inventory
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </Link>
            </div>
          </div>

          {/* Right - Calculator */}
          <div className="lg:sticky lg:top-24">
            <LoanCalculator />
          </div>
        </div>
      </div>
    </section>
  );
}

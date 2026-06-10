export default function TrustBanner() {
  const columns = [
    {
      title: "5.0 ★★★★★",
      subtitle: "Rated on Google",
      description: "47+ verified reviews — our customers speak for us.",
      icon: (
        <svg className="w-6 h-6 text-[#d4af37]" fill="currentColor" viewBox="0 0 20 20">
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ),
    },
    {
      title: "Zero Hidden Fees",
      subtitle: "Total Transparency",
      description: "What you see is what you pay. No surprises, no markups.",
      icon: (
        <svg className="w-6 h-6 text-[#d4af37]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
        </svg>
      ),
    },
    {
      title: "Full Loan Assistance",
      subtitle: "End-to-End Support",
      description: "We handle the paperwork and guide you through every step.",
      icon: (
        <svg className="w-6 h-6 text-[#d4af37]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v12m-3-2.818l.879.659c1.171.879 3.07.879 4.242 0 1.172-.879 1.172-2.303 0-3.182C13.536 12.219 12.768 12 12 12c-.725 0-1.45-.22-2.003-.659-1.106-.879-1.106-2.303 0-3.182s2.9-.879 4.006 0l.415.33M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
    },
  ];

  return (
    <section className="bg-white dark:bg-[#1c1b1b] border-b border-[#e5e2e1] dark:border-[#444748]">
      <div className="container-premium">
        <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[#e5e2e1] dark:divide-[#444748]">
          {columns.map((col) => (
            <div
              key={col.title}
              className="flex items-start gap-4 py-8 md:py-10 md:px-8 first:md:pl-0 last:md:pr-0"
            >
              <div className="flex-shrink-0 w-12 h-12 rounded-sm bg-[#f8f9fa] dark:bg-[#212020] flex items-center justify-center">
                {col.icon}
              </div>
              <div>
                <h3 className="text-headline-md text-[#1a1a1a] dark:text-white mb-1">{col.title}</h3>
                <p className="text-label-caps text-[#d4af37] mb-1">{col.subtitle}</p>
                <p className="text-sm text-[#444748] dark:text-[#c4c7c7] leading-relaxed">{col.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

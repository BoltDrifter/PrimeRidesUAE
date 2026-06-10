"use client";

import { useState, useEffect, useCallback } from "react";
import { testimonials } from "@/lib/testimonials";

export default function TestimonialsCarousel() {
  const [active, setActive] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const next = useCallback(() => {
    setActive((prev) => (prev + 1) % testimonials.length);
  }, []);

  const prev = useCallback(() => {
    setActive((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  }, []);

  useEffect(() => {
    if (isPaused) return;
    const interval = setInterval(next, 5000);
    return () => clearInterval(interval);
  }, [next, isPaused]);

  const t = testimonials[active];

  return (
    <section id="testimonials" className="section-gap bg-[#f8f9fa] dark:bg-[#141313]">
      <div className="container-premium">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-14 md:mb-20">
          <p className="text-label-caps text-[#d4af37] mb-3">Social Proof</p>
          <h2 className="text-headline-xl text-[#1a1a1a] dark:text-white mb-4">
            5.0 ★★★★★ From Our Customers
          </h2>
          <p className="text-body-md text-[#444748] dark:text-[#c4c7c7]">
            Don&apos;t just take our word for it — hear from real customers who have driven
            away happy with Prime Rides.
          </p>
        </div>

        {/* Review Highlight */}
        <div className="max-w-3xl mx-auto">
          <div
            className="relative bg-white dark:bg-[#1c1b1b] rounded-lg border border-[#e5e2e1] dark:border-[#444748] p-8 md:p-10"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
          >
            {/* Quote mark */}
            <div className="absolute top-6 left-6 md:top-8 md:left-8 text-5xl md:text-6xl text-[#d4af37]/10 font-serif leading-none select-none">
              &ldquo;
            </div>

            {/* Stars */}
            <div className="flex items-center gap-1 mb-5">
              {[1, 2, 3, 4, 5].map((star) => (
                <svg
                  key={star}
                  className={`w-5 h-5 transition-all duration-300 ${
                    star <= t.rating ? "text-[#d4af37]" : "text-[#e5e2e1]"
                  }`}
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
              ))}
            </div>

            {/* Text */}
            <blockquote className="text-body-lg text-[#444748] dark:text-[#c4c7c7] mb-6 leading-relaxed relative z-10">
              {t.text}
            </blockquote>

            {/* Tags */}
            <div className="flex flex-wrap gap-2 mb-6">
              {t.tags.map((tag) => (
                <span
                  key={tag}
                  className="inline-flex items-center px-3 py-1 rounded-full text-[11px] font-medium bg-[#d4af37]/10 dark:bg-[#d4af37]/20 text-[#735c00] dark:text-[#fed65b] border border-[#d4af37]/20"
                >
                  {tag}
                </span>
              ))}
            </div>

            {/* Author & Controls */}
            <div className="flex items-center justify-between pt-5 border-t border-[#e5e2e1]">
              <div>
                <p className="text-sm font-semibold text-[#1a1a1a] dark:text-white">{t.name}</p>
                <p className="text-xs text-[#444748] dark:text-[#c4c7c7]">
                  {t.source} Review · {t.date}
                </p>
              </div>
              <div className="flex items-center gap-3">
                <button
                  onClick={prev}
                  className="w-9 h-9 rounded-full border border-[#e5e2e1] dark:border-[#444748] flex items-center justify-center hover:border-[#1a1a1a] dark:hover:border-white transition-colors text-[#444748] dark:text-[#c4c7c7]"
                  aria-label="Previous review"
                >
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
                  </svg>
                </button>
                <button
                  onClick={next}
                  className="w-9 h-9 rounded-full border border-[#e5e2e1] dark:border-[#444748] flex items-center justify-center hover:border-[#1a1a1a] dark:hover:border-white transition-colors text-[#444748] dark:text-[#c4c7c7]"
                  aria-label="Next review"
                >
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                  </svg>
                </button>
              </div>
            </div>

            {/* Progress Dots */}
            <div className="flex items-center justify-center gap-1.5 mt-5">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setActive(index)}
                  className={`w-1.5 h-1.5 rounded-full transition-all duration-300 ${
                    index === active
                      ? "bg-[#1a1a1a] dark:bg-white w-4"
                      : "bg-[#c4c7c7] dark:bg-[#444748] hover:bg-[#444748] dark:hover:bg-[#c4c7c7]"
                  }`}
                  aria-label={`Go to review ${index + 1}`}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Google Rating Badge */}
        <div className="text-center mt-10">
          <a
            href="https://www.google.com/search?q=Prime+Rides+Cars+Trading+LLC+Dubai+reviews"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 px-5 py-3 rounded-sm border border-[#e5e2e1] dark:border-[#444748] hover:border-[#d4af37]/30 transition-colors group"
          >
            <span className="text-xl">⭐</span>
            <div className="text-left">
              <p className="text-sm font-semibold text-[#1a1a1a] dark:text-white">
                5.0 ★★★★★ · 47 Reviews
              </p>
              <p className="text-[11px] text-[#444748] dark:text-[#c4c7c7] group-hover:text-[#1a1a1a] dark:group-hover:text-white transition-colors">
                Read all reviews on Google
              </p>
            </div>
            <svg className="w-4 h-4 text-[#444748] dark:text-[#c4c7c7] group-hover:text-[#1a1a1a] dark:group-hover:text-white" viewBox="0 0 24 24" fill="currentColor">
              <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 01-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z" />
              <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
              <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
              <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}

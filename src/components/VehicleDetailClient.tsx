"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { type Vehicle, formatPrice, formatMileage } from "@/lib/vehicles";
import LoanCalculator from "./LoanCalculator";
export default function VehicleDetailClient({ vehicle }: { vehicle: Vehicle }) {
  const [currentImage, setCurrentImage] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const specItems = [
    { label: "Year", value: vehicle.year.toString() },
    { label: "Mileage", value: formatMileage(vehicle.mileage) },
    { label: "Body Type", value: vehicle.bodyType },
    { label: "Fuel Type", value: vehicle.fuelType },
    { label: "Transmission", value: vehicle.transmission },
    { label: "Specs", value: vehicle.specs },
    { label: "Color", value: vehicle.color },
    { label: "Engine", value: vehicle.engine },
  ];

  const statusColors: Record<string, string> = {
    "Available": "bg-green-50 text-green-700 border-green-200",
    "Just Arrived": "bg-blue-50 text-blue-700 border-blue-200",
    "Reserved": "bg-amber-50 text-amber-700 border-amber-200",
    "Special Price": "bg-red-50 text-red-700 border-red-200",
  };

  return (
    <>
      <div className="container-premium py-8">
        {/* Back Button */}
        <Link
          href="/inventory"
          className="inline-flex items-center gap-2 text-sm text-[#444748] dark:text-[#c4c7c7] hover:text-[#1a1a1a] dark:hover:text-white transition-colors mb-6"
        >
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M19 12H5m7 7l-7-7 7-7" />
          </svg>
          Back to Inventory
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
          {/* Left - Gallery */}
          <div className="lg:col-span-7">
            {/* Main Image */}
            <div
              className="relative aspect-[16/10] rounded-lg overflow-hidden bg-[#f8f9fa] dark:bg-[#212020] cursor-pointer group"
              onClick={() => setLightboxOpen(true)}
            >
              <img
                src={vehicle.images[currentImage]}
                alt={`${vehicle.year} ${vehicle.make} ${vehicle.model}`}
                className={`w-full h-full object-cover transition-all duration-500 ${
                  mounted ? "opacity-100" : "opacity-0"
                }`}
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors flex items-center justify-center">
                <div className="opacity-0 group-hover:opacity-100 transition-opacity bg-white/90 text-[#1a1a1a] px-4 py-2 rounded-sm text-sm font-medium">
                  Click to expand
                </div>
              </div>
            </div>

            {/* Thumbnails */}
            {vehicle.images.length > 1 && (
              <div className="flex gap-3 mt-4">
                {vehicle.images.map((img, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentImage(index)}
                    className={`flex-shrink-0 w-20 h-16 rounded-md overflow-hidden border-2 transition-all duration-200 ${
                      currentImage === index
                        ? "border-[#d4af37] opacity-100"
                        : "border-transparent opacity-60 hover:opacity-100"
                    }`}
                  >
                    <img
                      src={img}
                      alt={`${vehicle.make} ${vehicle.model} view ${index + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Right - Details */}
          <div className="lg:col-span-5">
            <div className={`transition-all duration-500 delay-200 ${mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}>
              {/* Status Badge */}
              <div className="flex items-center gap-3 mb-3">
                {vehicle.status !== "Available" && (
                  <span
                    className={`inline-block px-3 py-1 rounded-sm text-[10px] font-bold tracking-wider uppercase border ${
                      statusColors[vehicle.status]
                    }`}
                  >
                    {vehicle.status}
                  </span>
                )}
                <span className="text-label-caps text-[#d4af37]">Stock #{vehicle.id.toUpperCase()}</span>
              </div>

              {/* Title */}
              <h1 className="text-headline-xl text-[#1a1a1a] dark:text-white mb-1">
                {vehicle.year} {vehicle.make} {vehicle.model}
              </h1>
              <p className="text-display-lg text-[#d4af37] mb-6">
                {formatPrice(vehicle.price)}
              </p>

              {/* Description */}
              <p className="text-body-md text-[#444748] dark:text-[#c4c7c7] mb-6 leading-relaxed">
                {vehicle.description}
              </p>

              {/* Specs Grid */}
              <div className="grid grid-cols-2 gap-3 mb-6">
                {specItems.map((item) => (
                  <div key={item.label} className="p-3 rounded-sm bg-[#f8f9fa] dark:bg-[#212020] border border-[#e5e2e1] dark:border-[#444748]">
                    <p className="text-label-caps text-[#d4af37] text-[10px]">{item.label}</p>
                    <p className="text-sm text-[#1a1a1a] dark:text-white font-medium mt-0.5">{item.value}</p>
                  </div>
                ))}
              </div>

              {/* Features */}
              <div className="mb-6">
                <h3 className="text-label-caps text-[#1a1a1a] dark:text-white mb-3">Key Features</h3>
                <div className="grid grid-cols-1 gap-2">
                  {vehicle.features.map((feature) => (
                    <div key={feature} className="flex items-center gap-2.5 text-sm text-[#444748] dark:text-[#c4c7c7]">
                      <svg className="w-4 h-4 text-[#d4af37] flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                      </svg>
                      {feature}
                    </div>
                  ))}
                </div>
              </div>

              {/* CTAs */}
              <div className="flex flex-col sm:flex-row gap-3">
                <a
                  href={`https://wa.me/971585040890?text=${encodeURIComponent(
                    `Hi Prime Rides, I am interested in the ${vehicle.year} ${vehicle.make} ${vehicle.model} (AED ${formatPrice(vehicle.price)}) - Stock #${vehicle.id.toUpperCase()}. Is it available for a test drive?`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-gold flex-1 inline-flex items-center justify-center gap-2 px-6 py-3 rounded-sm text-button"
                >
                  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                  </svg>
                  Inquire on WhatsApp
                </a>
                <a
                  href="tel:+971585040890"
                  className="btn-ghost flex-1 inline-flex items-center justify-center gap-2 px-6 py-3 rounded-sm text-button dark:border-[#e5e2e1] dark:text-[#e5e2e1] dark:hover:bg-[#e5e2e1] dark:hover:text-[#1a1a1a]"
                >
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                  Call Now
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Finance Calculator Section */}
        <div className="mt-16 pt-16 border-t border-[#e5e2e1] dark:border-[#444748]">
          <div className="max-w-xl mx-auto">
            <LoanCalculator
              vehiclePrice={vehicle.price}
              vehicleName={`${vehicle.year} ${vehicle.make} ${vehicle.model}`}
            />
          </div>
        </div>
      </div>

      {/* Lightbox */}
      {lightboxOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center cursor-zoom-out"
          onClick={() => setLightboxOpen(false)}
        >
          <button
            onClick={() => setLightboxOpen(false)}
            className="absolute top-6 right-6 text-white/70 hover:text-white z-10"
            aria-label="Close lightbox"
          >
            <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>

          <div
            className="relative max-w-5xl max-h-[90vh] w-full h-full flex items-center justify-center p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={vehicle.images[currentImage]}
              alt={`${vehicle.make} ${vehicle.model}`}
              className="max-w-full max-h-full object-contain"
            />

            {/* Navigation */}
            {vehicle.images.length > 1 && (
              <>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setCurrentImage((prev) =>
                      prev === 0 ? vehicle.images.length - 1 : prev - 1
                    );
                  }}
                  className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors"
                  aria-label="Previous image"
                >
                  <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
                  </svg>
                </button>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setCurrentImage((prev) =>
                      prev === vehicle.images.length - 1 ? 0 : prev + 1
                    );
                  }}
                  className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors"
                  aria-label="Next image"
                >
                  <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                  </svg>
                </button>

                {/* Dots */}
                <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
                  {vehicle.images.map((_, index) => (
                    <button
                      key={index}
                      onClick={() => setCurrentImage(index)}
                      className={`w-2 h-2 rounded-full transition-all ${
                        index === currentImage
                          ? "bg-white w-4"
                          : "bg-white/40 hover:bg-white/60"
                      }`}
                      aria-label={`Go to image ${index + 1}`}
                    />
                  ))}
                </div>
              </>
            )}
          </div>
        </div>
      )}

    </>
  );
}

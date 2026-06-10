"use client";

import { useState, useMemo, useEffect } from "react";
import Link from "next/link";
import { vehicles, bodyTypes, makes, formatPrice, formatMileage, type Vehicle } from "@/lib/vehicles";

function VehicleCard({ vehicle, index }: { vehicle: Vehicle; index: number }) {
  const [imageLoaded, setImageLoaded] = useState(false);
  const [imgError, setImgError] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const statusColors: Record<string, string> = {
    "Available": "bg-green-50 text-green-700 border-green-200",
    "Just Arrived": "bg-blue-50 text-blue-700 border-blue-200",
    "Reserved": "bg-amber-50 text-amber-700 border-amber-200",
    "Special Price": "bg-red-50 text-red-700 border-red-200",
  };

  return (
    <Link
      href={`/inventory/${vehicle.id}`}
      className={`group block bg-white dark:bg-[#1c1b1b] rounded-lg overflow-hidden border border-[#e5e2e1] dark:border-[#444748] transition-all duration-500 hover:shadow-ambient hover:border-[#d4af37]/30 ${
        mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
      }`}
      style={{ transitionDelay: `${index * 80}ms` }}
    >
      {/* Image Container */}
      <div className="relative aspect-[16/10] overflow-hidden bg-[#f8f9fa] dark:bg-[#212020]">
        {!imgError ? (
          <img
            src={vehicle.images[0]}
            alt={`${vehicle.year} ${vehicle.make} ${vehicle.model}`}
            className={`w-full h-full object-cover transition-all duration-700 group-hover:scale-105 ${
              imageLoaded ? "opacity-100" : "opacity-0"
            }`}
            onLoad={() => setImageLoaded(true)}
            onError={() => setImgError(true)}
            loading="lazy"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-[#444748] dark:text-[#c4c7c7] text-sm">
            No Image Available
          </div>
        )}

        {/* Status Badge */}
        {vehicle.status !== "Available" && (
          <div className="absolute top-3 left-3">
            <span
              className={`inline-block px-2.5 py-1 rounded-sm text-[10px] font-bold tracking-wider uppercase border ${
                statusColors[vehicle.status]
              }`}
            >
              {vehicle.status}
            </span>
          </div>
        )}

        {/* Price Overlay */}
        <div className="absolute bottom-0 left-0 right-0 vehicle-overlay p-4">
          <span className="text-lg md:text-xl font-bold text-white font-montserrat">
            {formatPrice(vehicle.price)}
          </span>
        </div>
      </div>

      {/* Details */}
      <div className="p-4 md:p-5">
        <div className="flex items-start justify-between mb-2">
          <div>
            <h3 className="text-headline-md text-[#1a1a1a] dark:text-white">
              {vehicle.make} {vehicle.model}
            </h3>
            <p className="text-sm text-[#444748] dark:text-[#c4c7c7]">{vehicle.year}</p>
          </div>
        </div>

        {/* Specs Grid */}
        <div className="grid grid-cols-3 gap-3 py-3 border-t border-[#e5e2e1] dark:border-[#444748] mt-3">
          <div className="text-center">
            <p className="text-label-caps text-[#d4af37] text-[10px]">Mileage</p>
            <p className="text-xs text-[#444748] dark:text-[#c4c7c7] mt-0.5 font-medium">{formatMileage(vehicle.mileage)}</p>
          </div>
          <div className="text-center border-x border-[#e5e2e1] dark:border-[#444748]">
            <p className="text-label-caps text-[#d4af37] text-[10px]">Body</p>
            <p className="text-xs text-[#444748] dark:text-[#c4c7c7] mt-0.5 font-medium">{vehicle.bodyType}</p>
          </div>
          <div className="text-center">
            <p className="text-label-caps text-[#d4af37] text-[10px]">Specs</p>
            <p className="text-xs text-[#444748] dark:text-[#c4c7c7] mt-0.5 font-medium">{vehicle.specs}</p>
          </div>
        </div>

        {/* Learn More */}
        <div className="mt-3 pt-3 border-t border-[#e5e2e1] dark:border-[#444748]">
          <span className="text-label-caps text-[#1a1a1a] dark:text-white group-hover:text-[#d4af37] transition-colors inline-flex items-center gap-1.5">
            View Details
            <svg className="w-3 h-3 transition-transform group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </span>
        </div>
      </div>
    </Link>
  );
}

interface Filters {
  makes: string[];
  bodyTypes: string[];
  priceRange: [number, number];
  maxMileage: number;
}

export default function InventoryGrid() {
  const [filters, setFilters] = useState<Filters>({
    makes: [],
    bodyTypes: [],
    priceRange: [0, 1000000],
    maxMileage: 200000,
  });

  const [isFilterOpen, setIsFilterOpen] = useState(false);

  const maxPrice = useMemo(
    () => Math.max(...vehicles.map((v) => v.price)),
    []
  );

  const maxMileage = useMemo(
    () => Math.max(...vehicles.map((v) => v.mileage)),
    []
  );

  const filteredVehicles = useMemo(() => {
    return vehicles.filter((v) => {
      if (filters.makes.length > 0 && !filters.makes.includes(v.make)) return false;
      if (filters.bodyTypes.length > 0 && !filters.bodyTypes.includes(v.bodyType)) return false;
      if (v.price < filters.priceRange[0] || v.price > filters.priceRange[1]) return false;
      if (v.mileage > filters.maxMileage) return false;
      return true;
    });
  }, [filters]);

  const toggleMake = (make: string) => {
    setFilters((prev) => ({
      ...prev,
      makes: prev.makes.includes(make)
        ? prev.makes.filter((m) => m !== make)
        : [...prev.makes, make],
    }));
  };

  const toggleBodyType = (type: string) => {
    setFilters((prev) => ({
      ...prev,
      bodyTypes: prev.bodyTypes.includes(type)
        ? prev.bodyTypes.filter((t) => t !== type)
        : [...prev.bodyTypes, type],
    }));
  };

  const clearFilters = () => {
    setFilters({
      makes: [],
      bodyTypes: [],
      priceRange: [0, maxPrice],
      maxMileage: maxMileage,
    });
  };

  const hasActiveFilters =
    filters.makes.length > 0 ||
    filters.bodyTypes.length > 0 ||
    filters.priceRange[0] > 0 ||
    filters.priceRange[1] < maxPrice ||
    filters.maxMileage < maxMileage;

  return (
    <section id="inventory" className="section-gap bg-[#f8f9fa] dark:bg-[#141313]">
      <div className="container-premium">
        {/* Section Header */}
        <div className="flex items-end justify-between mb-10 md:mb-14">
          <div>
            <p className="text-label-caps text-[#d4af37] mb-3">Our Collection</p>
            <h2 className="text-headline-xl text-[#1a1a1a] dark:text-white">Featured Inventory</h2>
            <p className="text-body-md text-[#444748] dark:text-[#c4c7c7] mt-3 max-w-xl">
              Each vehicle is hand-selected, fully inspected, and ready to drive.
            </p>
          </div>
          <button
            onClick={() => setIsFilterOpen(!isFilterOpen)}
            className="hidden md:inline-flex items-center gap-2 px-4 py-2 rounded-sm text-button text-[#1a1a1a] dark:text-white border border-[#e5e2e1] dark:border-[#444748] hover:border-[#1a1a1a] dark:hover:border-white transition-colors"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 6h9.75M10.5 6a1.5 1.5 0 11-3 0m3 0a1.5 1.5 0 10-3 0M3.75 6H7.5m3 12h9.75m-9.75 0a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m-3.75 0H7.5m9-6h3.75m-3.75 0a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m-9.75 0h9.75" />
            </svg>
            Filters
          </button>
        </div>

        <div className="flex gap-8">
          {/* Mobile Filter Toggle */}
          <button
            onClick={() => setIsFilterOpen(!isFilterOpen)}
            className="md:hidden w-full mb-4 flex items-center justify-between px-4 py-3 rounded-sm border border-[#e5e2e1] dark:border-[#444748] text-sm text-[#444748] dark:text-[#c4c7c7]"
          >
            <span className="font-medium">Filters {hasActiveFilters ? `(${filteredVehicles.length})` : ""}</span>
            <svg className={`w-4 h-4 transition-transform ${isFilterOpen ? "rotate-180" : ""}`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
            </svg>
          </button>

          {/* Filters Sidebar */}
          <div
            className={`${
              isFilterOpen ? "block" : "hidden"
            } md:block w-full md:w-64 flex-shrink-0`}
          >
            <div className="bg-white dark:bg-[#1c1b1b] rounded-lg border border-[#e5e2e1] dark:border-[#444748] p-5 md:sticky md:top-24">
              <div className="flex items-center justify-between mb-5">
                <h3 className="text-sm font-semibold text-[#1a1a1a] dark:text-white">Filters</h3>
                {hasActiveFilters && (
                  <button
                    onClick={clearFilters}
                    className="text-xs text-[#444748] dark:text-[#c4c7c7] hover:text-[#1a1a1a] dark:hover:text-white underline"
                  >
                    Clear all
                  </button>
                )}
              </div>

              {/* Price Range */}
              <div className="mb-6">
                <p className="text-label-caps text-[#444748] dark:text-[#c4c7c7] mb-3">Price Range</p>
                <div className="space-y-2">
                  <input
                    type="range"
                    min={0}
                    max={maxPrice}
                    step={10000}
                    value={filters.priceRange[1]}
                    onChange={(e) =>
                      setFilters((prev) => ({
                        ...prev,
                        priceRange: [prev.priceRange[0], Number(e.target.value)],
                      }))
                    }
                    className="gold-slider w-full"
                  />
                  <div className="flex items-center justify-between text-xs text-[#444748] dark:text-[#c4c7c7]">
                    <span>AED 0</span>
                    <span className="font-medium text-[#1a1a1a] dark:text-white">
                      Up to AED {new Intl.NumberFormat("en-AE").format(filters.priceRange[1])}
                    </span>
                  </div>
                </div>
              </div>

              {/* Make */}
              <div className="mb-6">
                <p className="text-label-caps text-[#444748] dark:text-[#c4c7c7] mb-3">Brand</p>
                <div className="space-y-1.5">
                  {makes.map((make) => (
                    <label
                      key={make}
                      className="flex items-center gap-2.5 cursor-pointer group"
                    >
                      <input
                        type="checkbox"
                        checked={filters.makes.includes(make)}
                        onChange={() => toggleMake(make)}
                        className="w-4 h-4 rounded-sm border-[#c4c7c7] dark:border-[#444748] text-[#1a1a1a] dark:text-white focus:ring-[#d4af37]"
                      />
                      <span className="text-sm text-[#444748] dark:text-[#c4c7c7] group-hover:text-[#1a1a1a] dark:group-hover:text-white transition-colors">
                        {make}
                      </span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Body Type */}
              <div className="mb-6">
                <p className="text-label-caps text-[#444748] dark:text-[#c4c7c7] mb-3">Body Type</p>
                <div className="flex flex-wrap gap-2">
                  {bodyTypes.map((type) => (
                    <button
                      key={type}
                      onClick={() => toggleBodyType(type)}
                      className={`px-3 py-1.5 rounded-sm text-xs font-medium border transition-colors ${
                        filters.bodyTypes.includes(type)
                          ? "bg-[#1a1a1a] dark:bg-[#e5e2e1] text-white dark:text-[#1a1a1a] border-[#1a1a1a] dark:border-[#e5e2e1]"
                          : "bg-white dark:bg-[#2b2a2a] text-[#444748] dark:text-[#c4c7c7] border-[#e5e2e1] dark:border-[#444748] hover:border-[#1a1a1a] dark:hover:border-white"
                      }`}
                    >
                      {type}
                    </button>
                  ))}
                </div>
              </div>

              {/* Mileage */}
              <div>
                <p className="text-label-caps text-[#444748] dark:text-[#c4c7c7] mb-3">Max Mileage</p>
                <div className="space-y-2">
                  <input
                    type="range"
                    min={0}
                    max={maxMileage}
                    step={5000}
                    value={filters.maxMileage}
                    onChange={(e) =>
                      setFilters((prev) => ({
                        ...prev,
                        maxMileage: Number(e.target.value),
                      }))
                    }
                    className="gold-slider w-full"
                  />
                  <div className="flex items-center justify-between text-xs text-[#444748] dark:text-[#c4c7c7]">
                    <span>0 km</span>
                    <span className="font-medium text-[#1a1a1a] dark:text-white">
                      Up to {new Intl.NumberFormat("en-AE").format(filters.maxMileage)} km
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Vehicle Grid */}
          <div className="flex-1">
            {/* Results Count & Mobile Filters */}
            <div className="flex items-center justify-between mb-6">
              <p className="text-sm text-[#444748] dark:text-[#c4c7c7]">
                <span className="font-medium text-[#1a1a1a] dark:text-white">{filteredVehicles.length}</span> vehicles
                {hasActiveFilters && " found"}
              </p>
            </div>

            {/* Grid */}
            {filteredVehicles.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5 md:gap-6">
                {filteredVehicles.map((vehicle, index) => (
                  <VehicleCard key={vehicle.id} vehicle={vehicle} index={index} />
                ))}
              </div>
            ) : (
              <div className="text-center py-20">
                <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-[#f8f9fa] dark:bg-[#212020] flex items-center justify-center">
                  <svg className="w-8 h-8 text-[#444748] dark:text-[#c4c7c7]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" />
                  </svg>
                </div>
                <h3 className="text-headline-md text-[#1a1a1a] dark:text-white mb-2">No vehicles found</h3>
                <p className="text-sm text-[#444748] dark:text-[#c4c7c7] mb-4">Try adjusting your filters to see more results.</p>
                <button
                  onClick={clearFilters}
                  className="text-button text-[#d4af37] hover:underline"
                >
                  Clear all filters
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

"use client";

import { useState, useEffect } from "react";

export default function AlertBar() {
  const [isOpen, setIsOpen] = useState(true);
  const [currentTime, setCurrentTime] = useState<string>("");

  useEffect(() => {
    const now = new Date();
    const uaeOffset = 4; // UTC+4
    const uaeTime = new Date(now.getTime() + uaeOffset * 60 * 60 * 1000);
    const hours = uaeTime.getUTCHours();
    const minutes = uaeTime.getUTCMinutes();
    const isPM = hours >= 12;
    const displayHours = hours % 12 || 12;
    const displayMinutes = minutes.toString().padStart(2, "0");
    const ampm = isPM ? "PM" : "AM";
    setCurrentTime(`${displayHours}:${displayMinutes} ${ampm}`);

    const open = hours >= 9 && hours < 21; // 9 AM to 9 PM (closes 9:30)
    setIsOpen(hours >= 9 && hours < 21 || (hours === 21 && minutes < 30));
  }, []);

  return (
    <div className="bg-[#1a1a1a] text-white text-[11px] md:text-xs py-2.5 px-4">
      <div className="container-premium flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="flex items-center gap-1.5">
            <span
              className={`inline-block w-1.5 h-1.5 rounded-full ${
                isOpen ? "bg-green-400" : "bg-red-400"
              }`}
            />
            <span className="font-medium tracking-wide">
              {isOpen
                ? `● Open Now - Closes 9:30 PM (${currentTime})`
                : "● Closed - Opens 9:00 AM"}
            </span>
          </span>
        </div>
        <a
          href="https://maps.google.com/?q=Prime+Rides+Al+Qusais+Industrial+First+Dubai"
          target="_blank"
          rel="noopener noreferrer"
          className="text-white/70 hover:text-white transition-colors duration-300 flex items-center gap-1.5"
        >
          <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
            <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
          </svg>
          <span>Al Qusais Ind. First - Dubai</span>
        </a>
      </div>
    </div>
  );
}

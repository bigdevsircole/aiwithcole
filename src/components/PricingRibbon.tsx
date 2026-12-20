"use client";

import React from "react";

const CURRENCIES = [
  { code: "USD", price: "$3.64" },
  { code: "NGN", price: "₦5,000" },
  { code: "GBP", price: "£2.71" },
  { code: "EUR", price: "€3.17" },
  { code: "GHS", price: "GH₵37.9" },
  { code: "KES", price: "KSh470" },
  { code: "CAD", price: "C$4.99" },
  { code: "ZAR", price: "R65" },
];

export function PricingRibbon() {
  // Repeating list twice for infinite seamless CSS marquee loop
  const items = [...CURRENCIES, ...CURRENCIES, ...CURRENCIES];

  return (
    <div
      className="w-full overflow-hidden border-y border-[var(--border-main)] bg-[var(--bg-panel)]/90 py-2.5 backdrop-blur-sm select-none transition-colors duration-300"
      data-cursor-text="RATES"
    >
      <div className="animate-ticker flex items-center gap-8 text-[11px] font-mono tracking-wider">
        {items.map((item, idx) => (
          <div
            key={idx}
            className="flex items-center gap-2 whitespace-nowrap px-2 text-[var(--text-muted)] transition-colors hover:text-[var(--text-main)]"
          >
            <span className="font-semibold text-[var(--text-muted)]">{item.code}</span>
            <span className="font-bold text-[var(--text-main)]">{item.price}</span>
            <span className="text-[#E3342A]/40 ml-4">•</span>
          </div>
        ))}
      </div>
    </div>
  );
}

"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

const FAQS = [
  {
    q: "Does the person scanning my QR code need to install an app?",
    a: "No. Any smartphone camera (Android or iPhone) can scan the QR tag and open the alert page directly in their mobile browser.",
  },
  {
    q: "Is my phone number visible to the scanner?",
    a: "Never. WahanAlert hides your personal phone number and home address by default. Alerts and messages are delivered privately to your dashboard, push, email, SMS, or WhatsApp.",
  },
  {
    q: "Are there any monthly subscription fees for personal QR tags?",
    a: "Personal QR tags work with zero mandatory monthly fees for core in-app and email alerts. Optional Pro and Fleet plans add SMS/WhatsApp relays and live GPS trip tracking.",
  },
  {
    q: "Can residential societies or fleet operators order in bulk?",
    a: "Yes. We offer discounted bulk packs for residential societies (50 to 500+ units) with custom branding, plus full fleet & driver GPS tracking.",
  },
];

export function FaqAccordion() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="space-y-3">
      {FAQS.map((item, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div
            key={item.q}
            className="overflow-hidden rounded-xl border border-slate-200 bg-white"
          >
            <button
              type="button"
              onClick={() => setOpenIndex(isOpen ? null : idx)}
              className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-sm font-bold text-slate-900 sm:text-base"
            >
              <span>{item.q}</span>
              <ChevronDown
                className={`h-5 w-5 shrink-0 text-slate-500 transition-transform ${
                  isOpen ? "rotate-180" : ""
                }`}
              />
            </button>
            {isOpen && (
              <div className="border-t border-slate-100 px-5 py-4 text-sm text-slate-600">
                {item.a}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}

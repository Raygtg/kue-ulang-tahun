"use client";

import { useState } from "react";

type FaqItem = { question: string; answer: string };

export default function Faq({ items }: { items: FaqItem[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="divide-y divide-[#3B2417]/10 rounded-2xl bg-white border border-[#3B2417]/10 overflow-hidden">
      {items.map((item, i) => {
        const isOpen = openIndex === i;
        return (
          <div key={item.question}>
            <button
              type="button"
              onClick={() => setOpenIndex(isOpen ? null : i)}
              className="w-full flex items-center justify-between gap-4 px-5 py-4 text-left"
            >
              <span className="text-sm font-medium text-[#3B2417]">{item.question}</span>
              <span
                className={`shrink-0 h-6 w-6 rounded-full bg-[#FBEAF0] text-[#D1477A] flex items-center justify-center text-base transition-transform duration-300 ${
                  isOpen ? "rotate-45" : ""
                }`}
              >
                +
              </span>
            </button>
            <div
              className={`grid transition-all duration-300 ease-out ${
                isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
              }`}
            >
              <div className="overflow-hidden">
                <p className="px-5 pb-4 text-sm text-[#3B2417]/60">{item.answer}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
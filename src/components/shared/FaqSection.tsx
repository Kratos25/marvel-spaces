"use client";

import { useState } from "react";
import { Minus, Plus } from "lucide-react";
import { faqs } from "@/config/content";

export function FaqSection() {
  const [open, setOpen] = useState<number | null>(0);
  const columns = [faqs.filter((_, i) => i % 2 === 0), faqs.filter((_, i) => i % 2 === 1)];

  return (
    <section className="container-x py-16 md:py-20">
      <h2 className="section-title text-center">Frequently asked questions</h2>
      <div className="mt-10 grid gap-5 md:grid-cols-2 md:items-start">
        {columns.map((col, c) => (
          <div key={c} className="space-y-5">
            {col.map((faq) => {
              const index = faqs.indexOf(faq);
              const isOpen = open === index;
              return (
                <div key={faq.question} className="rounded-lg bg-white shadow-[0_8px_24px_rgba(20,20,40,0.06)]">
                  <button
                    type="button"
                    onClick={() => setOpen(isOpen ? null : index)}
                    aria-expanded={isOpen}
                    aria-controls={`faq-${index}`}
                    className="flex w-full items-start gap-5 px-6 py-6 text-left md:px-10"
                  >
                    {isOpen ? (
                      <Minus className="mt-0.5 h-5 w-5 shrink-0 text-ink" aria-hidden />
                    ) : (
                      <Plus className="mt-0.5 h-5 w-5 shrink-0 text-ink" aria-hidden />
                    )}
                    <span className="font-semibold text-brand-900">{faq.question}</span>
                  </button>
                  {isOpen && (
                    <p id={`faq-${index}`} className="-mt-2 px-6 pb-7 pl-16 text-sm leading-relaxed text-muted md:pr-10 md:pl-20">
                      {faq.answer}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        ))}
      </div>
    </section>
  );
}

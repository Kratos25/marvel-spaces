import { FileText } from "lucide-react";
import { whatWeDo } from "@/config/content";

export function WhatWeDo() {
  return (
    <section className="container-x py-12">
      <h2 className="section-title text-center">What we do</h2>
      <div className="mx-auto mt-10 grid max-w-5xl gap-8 md:grid-cols-3">
        {whatWeDo.map((item) => (
          <div key={item.title} className="flex flex-col items-center bg-brand-800 px-6 py-8 text-center text-white">
            <span className="flex h-16 w-16 items-center justify-center rounded-full border border-gold/50 bg-gold/10">
              <FileText className="h-7 w-7 text-gold" strokeWidth={1.5} aria-hidden />
            </span>
            <h3 className="mt-6 font-medium text-gold-light">{item.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-white/85">{item.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

import { services } from "@/config/content";

export function Services() {
  return (
    <section className="bg-sage py-16 md:py-20">
      <div className="container-x">
        <h2 className="section-title text-center">Our Services</h2>
        <div className="mx-auto mt-10 grid max-w-5xl gap-6 md:grid-cols-3">
          {services.map((s, i) => (
            <div key={s.title} className="rounded-xl border border-black/5 bg-white p-7">
              <span className="relative inline-block text-3xl font-semibold text-brand-900">
                <span className="absolute -top-1 left-4 -z-0 h-9 w-9 rounded-full bg-brand-100" aria-hidden />
                <span className="relative">{String(i + 1).padStart(2, "0")}</span>
              </span>
              <h3 className="mt-6 font-medium text-brand-700">{s.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted">{s.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

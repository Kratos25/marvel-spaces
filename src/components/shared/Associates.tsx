import Image from "next/image";
import { associates } from "@/config/content";

export function Associates() {
  const loop = [...associates, ...associates];
  return (
    <section className="py-14">
      <h2 className="section-title text-center">Our associates</h2>
      <div className="mt-8 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
        <ul className="flex w-max animate-marquee hover:[animation-play-state:paused]">
          {loop.map((a, i) => (
            <li key={i} aria-hidden={i >= associates.length} className="flex h-14 shrink-0 items-center pr-16">
              {a.logo ? (
                <Image src={a.logo} alt={a.name} width={150} height={56} className="h-12 w-auto object-contain" />
              ) : (
                <span className="text-xl font-semibold whitespace-nowrap text-ink/60">{a.name}</span>
              )}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

import { useEffect, useRef } from "react";

const partners = [
  { name: "University of Rwanda", abbr: "UR" },
  { name: "Bridge of Africa", abbr: "BOA" },
  { name: "CEBE", abbr: "CEBE" },
  { name: "Rwanda Biomedical Centre", abbr: "RBC" },
  { name: "Ministry of Health Rwanda", abbr: "MoH" },
  { name: "Africa Health Innovation", abbr: "AHI" },
];

function PartnerLogo({ name, abbr }: { name: string; abbr: string }) {
  return (
    <div
      className="flex items-center gap-3 px-8 py-4 rounded-xl mx-4 shrink-0 transition-all duration-200"
      style={{ backgroundColor: "white", border: "1px solid #e8f5ee" }}
    >
      <div
        className="w-10 h-10 rounded-full flex items-center justify-center text-xs font-bold text-white shrink-0"
        style={{ backgroundColor: "#0e5430" }}
      >
        {abbr.slice(0, 2)}
      </div>
      <span className="text-sm font-semibold whitespace-nowrap" style={{ color: "#1a1a1a" }}>
        {name}
      </span>
    </div>
  );
}

export function Partners() {
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    let animId: number;
    let position = 0;

    const animate = () => {
      position += 0.5;
      const halfWidth = el.scrollWidth / 2;
      if (position >= halfWidth) position = 0;
      el.style.transform = `translateX(-${position}px)`;
      animId = requestAnimationFrame(animate);
    };

    animId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animId);
  }, []);

  const doubled = [...partners, ...partners];

  return (
    <section
      id="partners"
      className="py-12 overflow-hidden"
      style={{ backgroundColor: "#f5f5f5", borderTop: "1px solid #e0e0e0", borderBottom: "1px solid #e0e0e0" }}
    >
      <p
        className="text-center text-xs font-semibold uppercase tracking-widest mb-8"
        style={{ color: "#0e5430" }}
      >
        Our Trusted Partners
      </p>
      <div className="overflow-hidden">
        <div
          ref={scrollRef}
          className="flex items-center"
          style={{ width: "max-content" }}
        >
          {doubled.map((p, i) => (
            <PartnerLogo key={`${p.abbr}-${i}`} name={p.name} abbr={p.abbr} />
          ))}
        </div>
      </div>
    </section>
  );
}

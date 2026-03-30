import { useEffect, useRef } from "react";
import urLogo from "../../assets/logo_for_ur.jpg";
import bridgeAfricaLogo from "../../assets/bridge africa.png";
import cebeLogo from "../../assets/cebe logo.png";

const partners = [
  { name: "University of Rwanda", logo: urLogo },
  { name: "Bridge of Africa", logo: bridgeAfricaLogo },
  { name: "CEBE", logo: cebeLogo },
];

function PartnerLogo({ name, logo }: { name: string; logo: string }) {
  return (
    <div className="flex items-center justify-center px-8 py-6 mx-8 shrink-0 transition-all duration-200">
      <img src={logo} alt={`${name} logo`} className="w-48 h-32 object-contain shrink-0" />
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
      <div className="text-center mb-8">
        <span
          className="inline-block text-sm md:text-base font-bold uppercase tracking-widest px-4 py-2 rounded-full"
          style={{ backgroundColor: "#82281a", color: "white" }}
        >
          Known by
        </span>
      </div>
      <div className="overflow-hidden">
        <div
          ref={scrollRef}
          className="flex items-center"
          style={{ width: "max-content" }}
        >
          {doubled.map((p, i) => (
            <PartnerLogo key={`${p.name}-${i}`} name={p.name} logo={p.logo} />
          ))}
        </div>
      </div>
    </section>
  );
}

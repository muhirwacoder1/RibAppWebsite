import { useRef, useEffect, useState } from "react";
import { Monitor, Home, Users, MessageCircle } from "lucide-react";

const services = [
  {
    icon: Monitor,
    title: "Digital Rehabilitation",
    description: "Access certified physiotherapy programs via our mobile app — guided exercises, progress tracking, and video consultations from any location in Rwanda.",
    color: "#0e5430",
  },
  {
    icon: Home,
    title: "Home-Based Care",
    description: "Our specialists bring rehabilitation directly to your home, ensuring safe, comfortable recovery in a familiar environment with professional oversight.",
    color: "#2d8653",
  },
  {
    icon: Users,
    title: "Caregiver Empowerment",
    description: "Structured training programs equip family members and professional caregivers with the skills needed to support rehabilitation confidently.",
    color: "#0e5430",
  },
  {
    icon: MessageCircle,
    title: "Online Consultation",
    description: "Instant access to licensed therapists and healthcare professionals through secure video calls, chat, and remote monitoring tools.",
    color: "#2d8653",
  },
];

export function Services() {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.15 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="services"
      ref={ref}
      className="py-20 md:py-28"
      style={{ backgroundColor: "white", fontFamily: "'Century Gothic', 'AppleGothic', 'Nunito', sans-serif" }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div
          className={`text-center mb-14 transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}
        >
          <span
            className="inline-block text-xs font-semibold uppercase tracking-widest px-3 py-1 rounded-full mb-4"
            style={{ backgroundColor: "#e8f5ee", color: "#0e5430" }}
          >
            What We Offer
          </span>
          <h2 style={{ fontSize: "clamp(1.8rem, 3.5vw, 2.6rem)", fontWeight: 800, color: "#1a1a1a" }}>
            Our Services
          </h2>
          <p className="mt-3 mx-auto" style={{ color: "#666", maxWidth: "560px", lineHeight: "1.7" }}>
            Comprehensive rehabilitation solutions tailored for individuals, families, and communities across Rwanda.
          </p>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, i) => {
            const Icon = service.icon;
            return (
              <div
                key={service.title}
                className={`group relative p-6 rounded-2xl transition-all duration-500 hover:shadow-xl hover:-translate-y-1 cursor-pointer ${
                  visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
                }`}
                style={{
                  backgroundColor: "white",
                  border: "1px solid #e8f5ee",
                  borderTop: `4px solid ${service.color}`,
                  transitionDelay: `${i * 100}ms`,
                }}
              >
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center mb-4 transition-all duration-200 group-hover:scale-110"
                  style={{ backgroundColor: "#e8f5ee" }}
                >
                  <Icon size={24} style={{ color: service.color }} />
                </div>
                <h3 className="mb-2 font-bold" style={{ color: "#1a1a1a", fontSize: "1.05rem" }}>
                  {service.title}
                </h3>
                <p className="text-sm leading-relaxed" style={{ color: "#666" }}>
                  {service.description}
                </p>
                <div
                  className="mt-4 text-xs font-semibold uppercase tracking-wide flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity"
                  style={{ color: service.color }}
                >
                  Learn More →
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

import { useRef, useEffect, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router";

const services = [
  {
    title: "Digital Rehabilitation",
    slug: "digital-rehabilitation",
    description: "Access certified physiotherapy programs via our mobile app — guided exercises, progress tracking, and video consultations from any location in Rwanda.",
    image: "/SERVISES/image-6.png",
    accent: "#c9a84c",
  },
  {
    title: "Home-Based Care",
    slug: "home-based-care",
    description: "Our specialists bring rehabilitation directly to your home, ensuring safe, comfortable recovery in a familiar environment with professional oversight.",
    image: "/SERVISES/image-4.png",
    accent: "#82281a",
  },
  {
    title: "Caregiver Empowerment",
    slug: "caregiver-empowerment",
    description: "Structured training programs equip family members and professional caregivers with the skills needed to support rehabilitation confidently.",
    image: "/SERVISES/image-3.png",
    accent: "#82281a",
  },
  {
    title: "Online Consultation",
    slug: "online-consultation",
    description: "Instant access to licensed therapists and healthcare professionals through secure video calls, chat, and remote monitoring tools.",
    image: "/SERVISES/image-5.png",
    accent: "#82281a",
  },
  {
    title: "Assistive Devices",
    slug: "assistive-devices",
    description: "Access high-quality, modern assistive devices like crutches, wheelchairs, and prosthetics to support independent living and rehabilitation.",
    image: "/SERVISES/assistive-devices.png",
    accent: "#FFAA00",
  },
];

function ServiceCard({
  service,
  index,
  visible,
  active,
  onHover,
  onLeave,
}: {
  service: (typeof services)[0];
  index: number;
  visible: boolean;
  active: boolean;
  onHover: () => void;
  onLeave: () => void;
}) {
  return (
    <div
      className="relative rounded-3xl overflow-hidden cursor-pointer shrink-0 transition-all duration-500 group"
      style={{
        width: active ? "300px" : "205px",
        height: "420px",
        transitionDelay: `${index * 80}ms`,
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(32px)",
      }}
      onMouseEnter={onHover}
      onMouseLeave={onLeave}
    >
      {/* Background Image */}
      <img
        src={service.image}
        alt={service.title}
        className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
      />

      {/* Dark gradient overlay — lighter when active */}
      <div
        className="absolute inset-0 transition-all duration-500"
        style={{
          background: active
            ? "linear-gradient(to top, rgba(130,40,26,0.88) 0%, rgba(130,40,26,0.3) 50%, rgba(0,0,0,0.15) 100%)"
            : "linear-gradient(to top, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.5) 50%, rgba(0,0,0,0.25) 100%)",
        }}
      />

      {/* Bottom content */}
      <div className="absolute bottom-0 left-0 right-0 p-5 flex items-end justify-between gap-3">
        <div>
          <p
            className="font-bold text-white leading-tight transition-all duration-300"
            style={{ fontSize: active ? "1.05rem" : "0.9rem", maxWidth: "170px" }}
          >
            {service.title}
          </p>
          {active && (
            <p
              className="text-white/75 text-xs mt-1.5 leading-relaxed"
              style={{ maxWidth: "200px" }}
            >
              {service.description}
            </p>
          )}
        </div>

        {/* Arrow button */}
        <Link
          to={`/services/${service.slug}`}
          className="shrink-0 w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110"
          style={{
            backgroundColor: active ? "#c9a84c" : "rgba(255,255,255,0.15)",
            backdropFilter: "blur(4px)",
          }}
          aria-label={`Learn more about ${service.title}`}
        >
          <ArrowUpRight
            size={18}
            style={{ color: active ? "white" : "rgba(255,255,255,0.9)" }}
          />
        </Link>
      </div>

      {/* Top label chip — only when not active */}
      {!active && (
        <div
          className="absolute top-4 left-4 px-2.5 py-1 rounded-full text-xs font-semibold"
          style={{ backgroundColor: "rgba(255,255,255,0.15)", backdropFilter: "blur(6px)", color: "white" }}
        >
          #{String(index + 1).padStart(2, "0")}
        </div>
      )}
    </div>
  );
}

export function Services() {
  const ref = useRef<HTMLDivElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.1 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  // Auto-slide on mobile
  useEffect(() => {
    const isMobile = window.matchMedia("(max-width: 768px)").matches;
    if (!isMobile || isPaused) return;

    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % services.length);
    }, 4000);

    return () => clearInterval(interval);
  }, [isPaused]);

  // Scroll active card into view on mobile
  useEffect(() => {
    const isMobile = window.matchMedia("(max-width: 768px)").matches;
    if (isMobile && scrollRef.current) {
      const activeElement = scrollRef.current.children[activeIndex] as HTMLElement;
      if (activeElement) {
        scrollRef.current.scrollTo({
          left: activeElement.offsetLeft - (scrollRef.current.clientWidth / 2) + (activeElement.clientWidth / 2),
          behavior: "smooth",
        });
      }
    }
  }, [activeIndex]);

  return (
    <section
      id="services"
      ref={ref}
      className="py-20 md:py-28 overflow-hidden"
      style={{ backgroundColor: "#82281a", fontFamily: "'Century Gothic', 'AppleGothic', 'Nunito', sans-serif" }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div
          className={`flex flex-col sm:flex-row items-start sm:items-end justify-between mb-12 gap-4 transition-all duration-700 ${
            visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
          }`}
        >
          <div>
            <span
              className="inline-block text-sm md:text-base font-bold uppercase tracking-widest px-4 py-2 rounded-full mb-4"
              style={{ backgroundColor: "#b77c00", color: "white" }}
            >
              What We Offer
            </span>
            <h2 style={{ fontSize: "clamp(1.8rem, 3.5vw, 2.6rem)", fontWeight: 800, color: "white" }}>
              Our Services
            </h2>
            <p className="mt-3" style={{ color: "rgba(255,255,255,0.8)", maxWidth: "480px", lineHeight: "1.7" }}>
              Comprehensive rehabilitation solutions tailored for individuals, families, and communities across Rwanda.
            </p>
          </div>

          {/* Service count badge */}
          <div
            className="flex items-center gap-2 px-4 py-2 rounded-full shrink-0"
            style={{ backgroundColor: "rgba(255,255,255,0.1)", border: "1px solid rgba(255,255,255,0.2)" }}
          >
            <span className="text-sm font-bold" style={{ color: "#FFAA00" }}>
              {String(activeIndex + 1).padStart(2, "0")}
            </span>
            <span className="text-sm" style={{ color: "rgba(255,255,255,0.3)" }}>/</span>
            <span className="text-sm" style={{ color: "rgba(255,255,255,0.5)" }}>
              {String(services.length).padStart(2, "0")}
            </span>
          </div>
        </div>

        {/* Cards row — scrollable on mobile */}
        <div
          ref={scrollRef}
          className="flex xl:justify-center gap-4 overflow-x-auto pb-4 px-4 md:px-0"
          style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onTouchStart={() => setIsPaused(true)}
          onTouchEnd={() => setIsPaused(false)}
        >
          {services.map((service, i) => (
            <ServiceCard
              key={service.title}
              service={service}
              index={i}
              visible={visible}
              active={activeIndex === i}
              onHover={() => setActiveIndex(i)}
              onLeave={() => {}}
            />
          ))}
        </div>

        {/* Dot indicators */}
        <div
          className={`flex justify-center items-center gap-2 mt-8 transition-all duration-700 delay-500 ${
            visible ? "opacity-100" : "opacity-0"
          }`}
        >
          {services.map((_, i) => (
            <button
              key={i}
              onClick={() => setActiveIndex(i)}
              className="rounded-full transition-all duration-300"
              style={{
                width: activeIndex === i ? "28px" : "8px",
                height: "8px",
                backgroundColor: activeIndex === i ? "#FFAA00" : "rgba(255,255,255,0.2)",
              }}
              aria-label={`View service ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

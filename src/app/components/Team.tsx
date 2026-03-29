import { useRef, useEffect, useState } from "react";


const team = [
  {
    name: "Uwase Flora",
    role: "Chief Executive Officer",
    image: "https://images.unsplash.com/photo-1710778044102-56a3a6b69a1b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600",
    bg: "#d4e8dc",
  },
  {
    name: "Shemsa Patience",
    role: "Chief Operations Officer",
    image: "https://images.unsplash.com/photo-1772547397971-22935ae9e140?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600",
    bg: "#e8f5ee",
  },
  {
    name: "Twizerimana Fannis",
    role: "Senior Consultant Physiotherapist",
    image: "https://images.unsplash.com/photo-1743896158768-ffbda6f2e9d8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600",
    bg: "#c9e0d4",
  },
  {
    name: "Peter Mooni Nyangenzi",
    role: "Occupational Therapist Specialist",
    image: "https://images.unsplash.com/photo-1608651172105-659699bd9267?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600",
    bg: "#f5e9ce",
  },
  {
    name: "Muhirwa Alex",
    role: "Software Developer",
    image: "https://images.unsplash.com/photo-1689857538296-b6e1a392a91d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600",
    bg: "#ddeee4",
  },
  {
    name: "Celia Fisher",
    role: "Advisor",
    image: "https://images.unsplash.com/photo-1710778044102-56a3a6b69a1b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600",
    bg: "#e8e0f5",
  },
  {
    name: "Farayi Kaseke",
    role: "Project Advisor",
    image: "https://images.unsplash.com/photo-1671450960874-0903baf942c5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600",
    bg: "#f0e8d8",
  },
];

export function Team() {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.1 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="team"
      ref={ref}
      className="py-20 md:py-28"
      style={{ backgroundColor: "#f5f5f5", fontFamily: "'Century Gothic', 'AppleGothic', 'Nunito', sans-serif" }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div
          className={`text-center mb-14 transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}
        >
          <span
            className="inline-block text-sm md:text-base font-bold uppercase tracking-widest px-4 py-2 rounded-full mb-4"
            style={{ backgroundColor: "#e8f5ee", color: "#FFAA00" }}
          >
            The People Behind LIVU Care
          </span>
          <h2 style={{ fontSize: "clamp(1.8rem, 3.5vw, 2.6rem)", fontWeight: 800, color: "#1a1a1a" }}>
            Meet Our Team
          </h2>
          <p className="mt-3 mx-auto" style={{ color: "#111", maxWidth: "520px", lineHeight: "1.7" }}>
            A passionate team of healthcare professionals, technologists, and community advocates united by a shared mission.
          </p>
        </div>

        {/* Cards Row */}
        <div
          className={`flex items-end justify-center gap-3 flex-wrap sm:flex-nowrap overflow-x-auto pb-2 transition-all duration-700 delay-200 ${
            visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
          style={{ scrollbarWidth: "none" }}
        >
          {team.map((member, i) => {
            const isActive = activeIndex === i;
            return (
              <div
                key={member.name}
                onMouseEnter={() => setActiveIndex(i)}
                className="relative shrink-0 cursor-pointer"
                style={{
                  width: isActive ? "200px" : "80px",
                  height: isActive ? "340px" : "260px",
                  borderRadius: "9999px",
                  overflow: "hidden",
                  transition: "width 0.5s cubic-bezier(0.4,0,0.2,1), height 0.5s cubic-bezier(0.4,0,0.2,1)",
                  backgroundColor: member.bg,
                  boxShadow: isActive
                    ? "0 20px 50px rgba(14,84,48,0.25)"
                    : "0 4px 16px rgba(0,0,0,0.08)",
                  transitionDelay: `${i * 40}ms`,
                }}
              >
                {/* Photo */}
                <img
                  src={member.image}
                  alt={member.name}
                  className="absolute bottom-0 left-0 w-full object-cover object-top"
                  style={{
                    height: isActive ? "100%" : "100%",
                    transition: "all 0.5s cubic-bezier(0.4,0,0.2,1)",
                    objectPosition: "top center",
                  }}
                />

                {/* Gradient overlay — only on active */}
                <div
                  className="absolute inset-0 transition-all duration-500"
                  style={{
                    background: isActive
                      ? "linear-gradient(to top, rgba(14,84,48,0.85) 0%, rgba(14,84,48,0.2) 45%, transparent 75%)"
                      : "linear-gradient(to top, rgba(0,0,0,0.15) 0%, transparent 50%)",
                  }}
                />

                {/* Name + Role — shown when active */}
                <div
                  className="absolute bottom-0 left-0 right-0 px-5 py-5 transition-all duration-500"
                  style={{
                    opacity: isActive ? 1 : 0,
                    transform: isActive ? "translateY(0)" : "translateY(10px)",
                  }}
                >
                  <p className="text-white font-bold leading-tight" style={{ fontSize: "1rem" }}>
                    {member.name}
                  </p>
                  <p className="text-white/75 mt-0.5" style={{ fontSize: "0.75rem", lineHeight: "1.4" }}>
                    {member.role}
                  </p>
                  {/* LinkedIn */}
                  <a
                    href="#"
                    aria-label={`${member.name} on LinkedIn`}
                    className="inline-flex items-center justify-center mt-3 w-7 h-7 rounded-full transition-all duration-200 hover:scale-110"
                    style={{ backgroundColor: "rgba(255,255,255,0.2)", color: "white" }}
                    onClick={(e) => e.stopPropagation()}
                  >
                    <img src="/icons8-linkedin-48.png" alt="LinkedIn" className="w-4 h-4 object-contain" />
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

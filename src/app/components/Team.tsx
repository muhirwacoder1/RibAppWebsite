import { useRef, useEffect, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";


const team = [
  {
    name: "Uwase Flora",
    role: "Chief Executive Officer",
    image: "/team/Screenshot 2026-03-29 111107.png",
    bg: "#fbeaea",
    linkedin: "https://www.linkedin.com/in/uwase-flora-006949281/",
  },
  {
    name: "Shemsa Patience",
    role: "Chief Operations Officer",
    image: "https://images.unsplash.com/photo-1772547397971-22935ae9e140?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600",
    bg: "#fff5f5",
    linkedin: "#",
  },
  {
    name: "Twizerimana Fannis",
    role: "Senior Consultant Physiotherapist",
    image: "https://images.unsplash.com/photo-1743896158768-ffbda6f2e9d8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600",
    bg: "#fce4e4",
    linkedin: "#",
  },
  {
    name: "Peter Mooni Nyangenzi",
    role: "Occupational Therapist Specialist",
    image: "https://images.unsplash.com/photo-1608651172105-659699bd9267?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600",
    bg: "#f5e9ce",
    linkedin: "https://www.linkedin.com/company/risebeyong-organisation/posts/?feedView=all",
  },
  {
    name: "Muhirwa Alex",
    role: "Software Developer",
    image: "https://images.unsplash.com/photo-1689857538296-b6e1a392a91d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600",
    bg: "#fdf1f1",
    linkedin: "#",
  },
  {
    name: "Celia Fisher",
    role: "Advisor",
    image: "https://images.unsplash.com/photo-1710778044102-56a3a6b69a1b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600",
    bg: "#e8e0f5",
    linkedin: "#",
  },
  {
    name: "Farayi Kaseke",
    role: "Project Advisor",
    image: "https://images.unsplash.com/photo-1671450960874-0903baf942c5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600",
    bg: "#f0e8d8",
    linkedin: "#",
  },
];

export function Team() {
  const ref = useRef<HTMLDivElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.1 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  const scroll = (direction: "left" | "right") => {
    if (scrollRef.current) {
      const scrollAmount = 240; // card width + gap approx
      scrollRef.current.scrollBy({ left: direction === "left" ? -scrollAmount : scrollAmount, behavior: "smooth" });
    }
  };

  return (
    <section
      id="team"
      ref={ref}
      className="py-20 md:py-28"
      style={{ backgroundColor: "#b77c00", fontFamily: "'Century Gothic', 'AppleGothic', 'Nunito', sans-serif" }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div
          className={`flex flex-col md:flex-row md:items-end justify-between mb-14 transition-all duration-700 gap-4 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}
        >
          <div className="text-left">
            <span
              className="inline-block text-sm md:text-base font-bold uppercase tracking-widest px-4 py-2 rounded-full mb-4"
              style={{ backgroundColor: "#82281a", color: "white" }}
            >
              The People Behind LIVU Care
            </span>
            <h2 style={{ fontSize: "clamp(1.8rem, 3.5vw, 2.6rem)", fontWeight: 800, color: "white" }}>
              Meet Our Team
            </h2>
            <p className="mt-3" style={{ color: "rgba(255,255,255,0.9)", maxWidth: "520px", lineHeight: "1.7" }}>
              A passionate team of healthcare professionals, technologists, and community advocates united by a shared mission.
            </p>
          </div>

          {/* Navigation Buttons */}
          <div className="flex items-center gap-4 shrink-0">
            <button
              onClick={() => scroll("left")}
              className="w-12 h-12 rounded-full flex items-center justify-center transition-all duration-300 hover:scale-105"
              style={{ border: "2px solid #82281a", backgroundColor: "white", color: "#82281a" }}
              aria-label="Scroll left"
            >
              <ChevronLeft size={24} />
            </button>
            <button
              onClick={() => scroll("right")}
              className="w-12 h-12 rounded-full flex items-center justify-center transition-all duration-300 hover:scale-105"
              style={{ backgroundColor: "#82281a", color: "white" }}
              aria-label="Scroll right"
            >
              <ChevronRight size={24} />
            </button>
          </div>
        </div>

        {/* Cards Row */}
        <div
          ref={scrollRef}
          className={`flex items-end justify-start gap-4 flex-nowrap overflow-x-auto pb-4 pt-2 transition-all duration-700 delay-200 ${
            visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
          style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
        >
          {team.map((member, i) => {
            return (
              <div
                key={member.name}
                className="relative shrink-0"
                style={{
                  width: "220px",
                  height: "360px",
                  borderRadius: "24px",
                  overflow: "hidden",
                  transition: "all 0.6s cubic-bezier(0.23, 1, 0.32, 1)",
                  backgroundColor: member.bg,
                  boxShadow: "0 4px 20px rgba(0,0,0,0.06)",
                  transitionDelay: `${i * 30}ms`,
                }}
              >
                {/* Photo */}
                <img
                  src={member.image}
                  alt={member.name}
                  className="absolute bottom-0 left-0 w-full object-cover object-top"
                  style={{
                    height: "100%",
                    transition: "all 0.5s cubic-bezier(0.4,0,0.2,1)",
                    objectPosition: "top center",
                  }}
                />

                {/* Gradient overlay */}
                <div
                  className="absolute inset-0 transition-all duration-500"
                  style={{
                    background: "linear-gradient(to top, rgba(130,40,26,0.85) 0%, rgba(130,40,26,0.2) 45%, transparent 75%)",
                  }}
                />

                {/* Name + Role */}
                <div
                  className="absolute bottom-0 left-0 right-0 px-5 pb-8 pt-10 flex flex-col items-center text-center transition-all duration-500"
                  style={{
                    opacity: 1,
                    visibility: "visible",
                    transform: "translateY(0)",
                  }}
                >
                  <p className="text-white font-bold leading-tight mb-1" style={{ fontSize: "1.05rem" }}>
                    {member.name}
                  </p>
                  <p className="text-white/80 font-medium" style={{ fontSize: "0.7rem", lineHeight: "1.3", maxWidth: "160px" }}>
                    {member.role}
                  </p>
                  {/* LinkedIn */}
                  <a
                    href={member.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${member.name} on LinkedIn`}
                    className="mt-4 w-8 h-8 rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110 active:scale-95"
                    style={{ backgroundColor: "rgba(255,255,255,0.25)", backdropFilter: "blur(4px)" }}
                    onClick={(e) => e.stopPropagation()}
                  >
                    <img src="/icons8-linkedin-48.png" alt="LinkedIn" className="w-5 h-5 object-contain" />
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

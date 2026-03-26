import { useRef, useEffect, useState } from "react";
import { Linkedin } from "lucide-react";

const team = [
  { name: "Uwase Flora", role: "Chief Executive Officer", initials: "UF", bg: "#0e5430" },
  { name: "Shemsa Patience", role: "Chief Operations Officer", initials: "SP", bg: "#2d8653" },
  { name: "Twizerimana Fannis", role: "Senior Consultant Physiotherapist", initials: "TF", bg: "#0e5430" },
  { name: "Peter Mooni Nyangenzi", role: "Occupational Therapist Specialist", initials: "PN", bg: "#2d8653" },
  { name: "Muhirwa Alex", role: "Software Developer", initials: "MA", bg: "#0e5430" },
  { name: "Celia Fisher", role: "Advisor", initials: "CF", bg: "#c9a84c" },
  { name: "Farayi Kaseke", role: "Project Advisor", initials: "FK", bg: "#c9a84c" },
];

export function Team() {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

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
            The People Behind LIVU Care
          </span>
          <h2 style={{ fontSize: "clamp(1.8rem, 3.5vw, 2.6rem)", fontWeight: 800, color: "#1a1a1a" }}>
            Meet Our Team
          </h2>
          <p className="mt-3 mx-auto" style={{ color: "#666", maxWidth: "520px", lineHeight: "1.7" }}>
            A passionate team of healthcare professionals, technologists, and community advocates united by a shared mission.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {team.map((member, i) => (
            <div
              key={member.name}
              className={`group flex flex-col items-center text-center p-6 rounded-2xl transition-all duration-500 hover:shadow-xl hover:-translate-y-1 ${
                visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
              style={{
                backgroundColor: "white",
                border: "1px solid #e8f5ee",
                transitionDelay: `${i * 80}ms`,
              }}
            >
              {/* Avatar */}
              <div
                className="w-20 h-20 rounded-full flex items-center justify-center mb-4 text-white font-bold text-xl shadow-md transition-transform duration-200 group-hover:scale-105"
                style={{ backgroundColor: member.bg }}
              >
                {member.initials}
              </div>

              <h3 className="font-bold mb-1" style={{ color: "#1a1a1a", fontSize: "0.95rem" }}>
                {member.name}
              </h3>
              <p className="text-xs mb-4 leading-snug" style={{ color: "#666" }}>
                {member.role}
              </p>

              {/* LinkedIn */}
              <a
                href="#"
                aria-label={`${member.name} on LinkedIn`}
                className="w-8 h-8 rounded-full flex items-center justify-center transition-all duration-200 opacity-0 group-hover:opacity-100 hover:scale-110"
                style={{ backgroundColor: "#e8f5ee", color: "#0e5430" }}
              >
                <Linkedin size={14} />
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

import { useRef, useEffect, useState } from "react";
import { CheckCircle2 } from "lucide-react";

const points = [
  "Digital guidance tailored for home recovery",
  "Professional caregiver training programs",
  "Real-time access to certified physiotherapists",
  "Affordable plans designed for African households",
];

export function Uniqueness() {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.2 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="about"
      ref={ref}
      className="py-20 md:py-28"
      style={{ backgroundColor: "white", fontFamily: "'Century Gothic', 'AppleGothic', 'Nunito', sans-serif" }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Image */}
          <div
            className={`relative transition-all duration-700 ${visible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-8"}`}
          >
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1756312177227-1dbdead7841f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800"
                alt="Person learning digital rehabilitation on phone"
                className="w-full h-[460px] object-cover"
              />
              {/* Floating card */}
              <div
                className="absolute bottom-6 left-6 right-6 p-4 rounded-xl backdrop-blur-sm"
                style={{ backgroundColor: "rgba(14, 84, 48, 0.92)" }}
              >
                <p className="text-white text-sm font-medium">🌍 Serving communities across Rwanda since 2022</p>
              </div>
            </div>
            {/* Decorative */}
            <div
              className="absolute -bottom-6 -right-6 w-40 h-40 rounded-2xl -z-10"
              style={{ backgroundColor: "#e8f5ee" }}
            />
            <div
              className="absolute -top-6 -left-6 w-24 h-24 rounded-full -z-10"
              style={{ backgroundColor: "#c9a84c", opacity: 0.15 }}
            />
          </div>

          {/* Text */}
          <div
            className={`transition-all duration-700 delay-200 ${visible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-8"}`}
          >
            <span
              className="inline-block text-xs font-semibold uppercase tracking-widest px-3 py-1 rounded-full mb-4"
              style={{ backgroundColor: "#e8f5ee", color: "#0e5430" }}
            >
              What Makes Us Different
            </span>
            <h2 className="mb-5" style={{ fontSize: "clamp(1.6rem, 3vw, 2.4rem)", fontWeight: 800, color: "#1a1a1a", lineHeight: 1.2 }}>
              Breaking Barriers in{" "}
              <span style={{ color: "#0e5430" }}>Home Rehabilitation</span>
            </h2>
            <p className="mb-8" style={{ color: "#4a4a4a", lineHeight: "1.8", fontSize: "1rem" }}>
              Many families in Rwanda struggle with distance, cost, and limited rehab access.
              LIVU Care brings care home with digital guidance, caregiver training, and
              professional support — making rehabilitation accessible to everyone, everywhere.
            </p>

            <ul className="space-y-3 mb-8">
              {points.map((point) => (
                <li key={point} className="flex items-start gap-3">
                  <CheckCircle2 size={20} className="mt-0.5 shrink-0" style={{ color: "#0e5430" }} />
                  <span style={{ color: "#4a4a4a", fontSize: "0.95rem" }}>{point}</span>
                </li>
              ))}
            </ul>

            <a
              href="#services"
              onClick={(e) => { e.preventDefault(); document.querySelector("#services")?.scrollIntoView({ behavior: "smooth" }); }}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full font-semibold text-sm transition-all duration-200 hover:bg-[#0e5430] hover:text-white"
              style={{ border: "2px solid #0e5430", color: "#0e5430" }}
            >
              Learn More About Our Services
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
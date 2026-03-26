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
            style={{ height: "480px" }}
          >
            {/* Decorative background dots */}
            <div className="absolute bottom-0 left-0 w-32 h-32 -z-10"
              style={{
                backgroundImage: "radial-gradient(circle, #0e5430 1.5px, transparent 1.5px)",
                backgroundSize: "14px 14px",
                opacity: 0.18,
              }}
            />
            <div className="absolute top-4 right-4 w-20 h-20 -z-10"
              style={{
                backgroundImage: "radial-gradient(circle, #c9a84c 1.5px, transparent 1.5px)",
                backgroundSize: "12px 12px",
                opacity: 0.25,
              }}
            />

            {/* Image 1 — top left, larger */}
            <div
              className="absolute top-0 left-0 rounded-2xl overflow-hidden shadow-2xl"
              style={{
                width: "72%",
                height: "58%",
                border: "5px solid white",
                zIndex: 2,
              }}
            >
              <img
                src="https://images.unsplash.com/photo-1756312177227-1dbdead7841f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800"
                alt="Person learning digital rehabilitation on phone"
                className="w-full h-full object-cover"
              />
            </div>

            {/* Image 2 — overlapping bottom right */}
            <div
              className="absolute rounded-2xl overflow-hidden shadow-2xl"
              style={{
                width: "70%",
                height: "54%",
                bottom: 0,
                right: 0,
                border: "5px solid white",
                zIndex: 3,
              }}
            >
              <img
                src="https://images.unsplash.com/photo-1553777907-f5dbbbb44d7c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800"
                alt="LIVU Care team supporting the community"
                className="w-full h-full object-cover"
              />
            </div>

            {/* Green accent shape top-right */}
            <div
              className="absolute -top-6 right-8 w-12 h-12 rotate-45 rounded-md -z-10"
              style={{ backgroundColor: "#e8f5ee", border: "2px solid #0e5430", opacity: 0.7 }}
            />
            {/* Small gold badge */}
            <div
              className="absolute z-10 flex flex-col items-center justify-center rounded-2xl shadow-lg"
              style={{
                width: "88px",
                height: "88px",
                bottom: "26%",
                left: "54%",
                transform: "translate(-50%, 50%)",
                backgroundColor: "#0e5430",
              }}
            >
              <span className="text-white font-bold" style={{ fontSize: "1.4rem" }}>4+</span>
              <span className="text-white/80 text-xs text-center leading-tight px-1">Years of Care</span>
            </div>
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
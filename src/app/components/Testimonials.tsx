import { useRef, useEffect, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

const testimonials = [
  {
    quote:
      "LIVU Care changed my son's life. We no longer have to travel hours for physiotherapy. The sessions are easy to follow and the therapists are so supportive. I feel equipped with real skills and knowledge I can use every day.",
    name: "Marie K.",
    role: "Parent, Kigali",
    image: "https://images.unsplash.com/photo-1648557649474-3fa0d0c63bd5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600",
  },
  {
    quote:
      "As a caregiver, the training gave me the confidence to support my patient at home. I feel equipped with real skills and knowledge I can use every day. Consequat non fringilla risus convallis.",
    name: "Jean-Pierre N.",
    role: "Caregiver, Huye",
    image: "https://images.unsplash.com/photo-1550051414-003c9007794c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600",
  },
  {
    quote:
      "The online consultation feature is a game changer for rural communities. Patients who would never access a clinic can now get world-class advice from certified professionals.",
    name: "Dr. Aisha M.",
    role: "Partner Clinician",
    image: "https://images.unsplash.com/photo-1565134367397-3d1f7af5f4ef?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600",
  },
];

export function Testimonials() {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const [current, setCurrent] = useState(0);
  const [animating, setAnimating] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.2 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const interval = setInterval(() => navigate("next"), 6000);
    return () => clearInterval(interval);
  }, [current]);

  const navigate = (dir: "prev" | "next") => {
    if (animating) return;
    setAnimating(true);
    setTimeout(() => {
      setCurrent((c) =>
        dir === "next"
          ? (c + 1) % testimonials.length
          : (c - 1 + testimonials.length) % testimonials.length
      );
      setAnimating(false);
    }, 300);
  };

  const t = testimonials[current];

  return (
    <section
      id="testimonials"
      ref={ref}
      className="py-20 md:py-28"
      style={{
        backgroundColor: "white",
        fontFamily: "'Century Gothic', 'AppleGothic', 'Nunito', sans-serif",
      }}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          className={`grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center transition-all duration-700 ${
            visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          {/* ── Left: Photo with decorative frame ── */}
          <div className="relative flex items-center justify-center">
            {/* Dot-grid background */}
            <div
              className="absolute inset-0 -z-10"
              style={{
                backgroundImage:
                  "radial-gradient(circle, #c9a84c 1.2px, transparent 1.2px)",
                backgroundSize: "18px 18px",
                opacity: 0.18,
              }}
            />

            {/* Green accent bar — top */}
            <div
              className="absolute rounded-lg"
              style={{
                width: "56%",
                height: "14px",
                top: "-8px",
                left: "50%",
                transform: "translateX(-50%)",
                backgroundColor: "#0e5430",
                borderRadius: "6px 6px 0 0",
              }}
            />

            {/* Photo */}
            <div
              className="relative overflow-hidden shadow-2xl"
              style={{
                width: "100%",
                maxWidth: "360px",
                height: "420px",
                borderRadius: "16px",
                transition: "opacity 0.3s ease",
                opacity: animating ? 0 : 1,
              }}
            >
              <img
                src={t.image}
                alt={t.name}
                className="w-full h-full object-cover object-top"
              />
            </div>

            {/* Green accent bar — bottom */}
            <div
              className="absolute rounded-lg"
              style={{
                width: "56%",
                height: "14px",
                bottom: "-8px",
                left: "50%",
                transform: "translateX(-50%)",
                backgroundColor: "#0e5430",
                borderRadius: "0 0 6px 6px",
              }}
            />
          </div>

          {/* ── Right: Content ── */}
          <div>
            {/* Heading */}
            <h2
              className="mb-2"
              style={{ fontSize: "clamp(2.2rem, 4.5vw, 3.2rem)", fontWeight: 800, color: "#FFAA00" }}
            >
              Testimonials
            </h2>
            <p className="mb-8" style={{ color: "#111", lineHeight: "1.6", fontSize: "0.95rem" }}>
              Real stories from families, caregivers, and clinicians across Rwanda.
            </p>

            {/* Opening quote mark */}
            <div style={{ color: "#0e5430", lineHeight: 1 }}>
              <svg width="40" height="32" viewBox="0 0 40 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M0 32V19.2C0 13.0667 1.6 8.26667 4.8 4.8C8 1.33333 12.5333 0 18.4 0V6.4C15.4667 6.4 13.2 7.2 11.6 8.8C10 10.4 9.2 12.8 9.2 16H16V32H0ZM24 32V19.2C24 13.0667 25.6 8.26667 28.8 4.8C32 1.33333 36.5333 0 42.4 0V6.4C39.4667 6.4 37.2 7.2 35.6 8.8C34 10.4 33.2 12.8 33.2 16H40V32H24Z" fill="#0e5430" fillOpacity="0.15"/>
              </svg>
            </div>

            {/* Quote text */}
            <div
              style={{
                minHeight: "130px",
                transition: "opacity 0.3s ease",
                opacity: animating ? 0 : 1,
              }}
            >
              <p
                className="mb-6"
                style={{ color: "#111", lineHeight: "1.85", fontSize: "clamp(0.92rem, 1.5vw, 1.05rem)" }}
              >
                {t.quote}
              </p>

              {/* Name & role */}
              <div className="flex items-end justify-between">
                <div>
                  <p className="font-bold" style={{ color: "#1a1a1a", fontSize: "1rem" }}>
                    {t.name}
                  </p>
                  <p className="text-sm" style={{ color: "#888" }}>
                    {t.role}
                  </p>
                </div>

                {/* Closing quote mark */}
                <div style={{ color: "#0e5430", lineHeight: 1 }}>
                  <svg width="40" height="32" viewBox="0 0 40 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M40 0V12.8C40 18.9333 38.4 23.7333 35.2 27.2C32 30.6667 27.4667 32 21.6 32V25.6C24.5333 25.6 26.8 24.8 28.4 23.2C30 21.6 30.8 19.2 30.8 16H24V0H40ZM16 0V12.8C16 18.9333 14.4 23.7333 11.2 27.2C8 30.6667 3.46667 32 -2.4 32V25.6C0.533333 25.6 2.8 24.8 4.4 23.2C6 21.6 6.8 19.2 6.8 16H0V0H16Z" fill="#0e5430" fillOpacity="0.15"/>
                  </svg>
                </div>
              </div>
            </div>

            {/* Navigation buttons */}
            <div className="flex items-center gap-4 mt-8">
              <button
                onClick={() => navigate("prev")}
                className="w-11 h-11 rounded-full flex items-center justify-center transition-all duration-200 hover:scale-105"
                style={{ border: "2px solid #0e5430", color: "#0e5430", backgroundColor: "white" }}
                aria-label="Previous testimonial"
              >
                <ChevronLeft size={18} />
              </button>
              <button
                onClick={() => navigate("next")}
                className="w-11 h-11 rounded-full flex items-center justify-center transition-all duration-200 hover:scale-105"
                style={{ backgroundColor: "#0e5430", color: "white" }}
                aria-label="Next testimonial"
              >
                <ChevronRight size={18} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
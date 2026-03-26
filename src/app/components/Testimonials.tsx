import { useRef, useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";

const testimonials = [
  {
    quote: "LIVU Care changed my son's life. We no longer have to travel hours for physiotherapy. The sessions are easy to follow and the therapists are so supportive.",
    name: "Marie K.",
    role: "Parent, Kigali",
    stars: 5,
  },
  {
    quote: "As a caregiver, the training gave me the confidence to support my patient at home. I feel equipped with real skills and knowledge I can use every day.",
    name: "Jean-Pierre N.",
    role: "Caregiver, Huye",
    stars: 5,
  },
  {
    quote: "The online consultation feature is a game changer for rural communities. Patients who would never access a clinic can now get world-class advice.",
    name: "Dr. Aisha M.",
    role: "Partner Clinician",
    stars: 5,
  },
];

function Stars({ count }: { count: number }) {
  return (
    <div className="flex gap-1">
      {Array.from({ length: count }).map((_, i) => (
        <span key={i} style={{ color: "#c9a84c" }}>★</span>
      ))}
    </div>
  );
}

export function Testimonials() {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.2 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  // Auto-advance
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((c) => (c + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const prev = () => setCurrent((c) => (c - 1 + testimonials.length) % testimonials.length);
  const next = () => setCurrent((c) => (c + 1) % testimonials.length);

  return (
    <section
      ref={ref}
      className="py-20 md:py-28"
      style={{ backgroundColor: "#e8f5ee", fontFamily: "'Century Gothic', 'AppleGothic', 'Nunito', sans-serif" }}
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div
          className={`text-center mb-14 transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}
        >
          <span
            className="inline-block text-xs font-semibold uppercase tracking-widest px-3 py-1 rounded-full mb-4"
            style={{ backgroundColor: "#0e5430", color: "white" }}
          >
            Testimonials
          </span>
          <h2 style={{ fontSize: "clamp(1.8rem, 3.5vw, 2.6rem)", fontWeight: 800, color: "#1a1a1a" }}>
            What People Say
          </h2>
        </div>

        {/* Carousel */}
        <div
          className={`relative transition-all duration-700 delay-200 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
        >
          <div
            className="rounded-3xl p-8 md:p-12 shadow-lg"
            style={{ backgroundColor: "white" }}
          >
            {/* Quote icon */}
            <div
              className="w-12 h-12 rounded-xl flex items-center justify-center mb-6"
              style={{ backgroundColor: "#e8f5ee" }}
            >
              <Quote size={22} style={{ color: "#0e5430" }} />
            </div>

            {/* Testimonial content with transition */}
            <div className="min-h-[120px]">
              <p
                className="mb-6 italic"
                style={{ color: "#333", lineHeight: "1.8", fontSize: "clamp(1rem, 2vw, 1.15rem)" }}
              >
                "{testimonials[current].quote}"
              </p>
            </div>

            <Stars count={testimonials[current].stars} />

            <div className="mt-4 flex items-center gap-4">
              <div
                className="w-11 h-11 rounded-full flex items-center justify-center text-white font-bold text-sm"
                style={{ backgroundColor: "#0e5430" }}
              >
                {testimonials[current].name.charAt(0)}
              </div>
              <div>
                <p className="font-bold" style={{ color: "#1a1a1a" }}>{testimonials[current].name}</p>
                <p className="text-sm" style={{ color: "#666" }}>{testimonials[current].role}</p>
              </div>
            </div>
          </div>

          {/* Navigation */}
          <div className="flex items-center justify-center gap-4 mt-8">
            <button
              onClick={prev}
              className="w-10 h-10 rounded-full flex items-center justify-center transition-all duration-200 hover:scale-110"
              style={{ backgroundColor: "white", color: "#0e5430", border: "2px solid #0e5430" }}
              aria-label="Previous testimonial"
            >
              <ChevronLeft size={18} />
            </button>

            <div className="flex gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrent(i)}
                  className="rounded-full transition-all duration-300"
                  style={{
                    width: i === current ? "24px" : "8px",
                    height: "8px",
                    backgroundColor: i === current ? "#0e5430" : "#a0c4b0",
                  }}
                  aria-label={`Go to testimonial ${i + 1}`}
                />
              ))}
            </div>

            <button
              onClick={next}
              className="w-10 h-10 rounded-full flex items-center justify-center transition-all duration-200 hover:scale-110"
              style={{ backgroundColor: "#0e5430", color: "white" }}
              aria-label="Next testimonial"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

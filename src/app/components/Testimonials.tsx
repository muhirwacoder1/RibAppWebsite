import { useRef, useEffect, useState } from "react";

const testimonials = [
  {
    quote:
      "With LIVU Care, I will know exactly how to support your child at home and i will see real improvement every day.",
    name: "Marie K.",
    role: "Parent, Kigali",
    image: "/tetimonials.jpeg",
  },
];

export function Testimonials() {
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

  const t = testimonials[0];

  return (
    <section
      id="testimonials"
      ref={ref}
      className="pt-8 pb-12 md:pt-10 md:pb-16"
      style={{
        backgroundColor: "#FAF7F2",
        fontFamily: "'Century Gothic', 'AppleGothic', 'Nunito', sans-serif",
      }}
    >
      <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center">
        {/* TESTIMONIALS label — typography untouched */}
        <p
          style={{
            letterSpacing: "0.2em",
            fontSize: "1.3rem",
            fontWeight: 600,
            color: "#FFAA00",
            textTransform: "uppercase",
            marginBottom: "1rem",
          }}
        >
          TESTIMONIALS
        </p>

        {/* Large decorative quote mark */}
        <div
          style={{
            color: "#FFAA00",
            fontSize: "4.5rem",
            lineHeight: 1,
            marginBottom: "1.25rem",
            fontFamily: "Georgia, serif",
          }}
        >
          ❝
        </div>

        {/* Quote text */}
        <div
          className={`transition-all duration-700 ${
            visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
          }`}
        >
          <p
            style={{
              color: "#1a1a1a",
              fontWeight: 700,
              lineHeight: "1.6",
              fontSize: "clamp(1.15rem, 2.5vw, 1.5rem)",
              marginBottom: "2rem",
            }}
          >
            {t.quote}
          </p>

          {/* Avatar + Name + Role */}
          <div className="flex items-center justify-center gap-3">
            <img
              src={t.image}
              alt={t.name}
              style={{
                width: "44px",
                height: "44px",
                borderRadius: "50%",
                objectFit: "cover",
                objectPosition: "top",
                flexShrink: 0,
              }}
            />
            <div className="text-left">
              <p style={{ fontWeight: 700, color: "#1a1a1a", fontSize: "0.95rem", marginBottom: "1px" }}>
                {t.name}
              </p>
              <p style={{ color: "#888", fontSize: "0.8rem" }}>{t.role}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
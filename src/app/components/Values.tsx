import { useRef, useEffect, useState } from "react";

const values = [
  {
    name: "Life",
    description: "Supporting dignity, wellbeing, and fuller lives through accessible rehabilitation care for all.",
    emoji: "💚",
    image: "https://images.unsplash.com/photo-1773227057385-670ca05191da?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600",
  },
  {
    name: "Inclusion",
    description: "Expanding equal access, participation, and belonging in homes and communities across Rwanda.",
    emoji: "🤝",
    image: "https://images.unsplash.com/photo-1576089235406-0612d7bb033e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600",
  },
  {
    name: "Vitality",
    description: "Building strength, function, resilience, and the ability to thrive through evidence-based rehabilitation.",
    emoji: "⚡",
    image: "https://images.unsplash.com/photo-1758274526589-e33e9707ddca?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600",
  },
  {
    name: "Uplift",
    description: "Empowering persons with disabilities and caregivers through capacity building and meaningful job opportunities.",
    emoji: "🌱",
    image: "https://images.unsplash.com/photo-1634252701528-769062298807?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600",
  },
];

export function Values() {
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
            className="inline-block text-xs font-semibold uppercase tracking-widest px-3 py-1 rounded-full mb-4"
            style={{ backgroundColor: "#e8f5ee", color: "#0e5430" }}
          >
            Our Foundation
          </span>
          <h2 style={{ fontSize: "clamp(1.8rem, 3.5vw, 2.6rem)", fontWeight: 800, color: "#1a1a1a" }}>
            Our Values
          </h2>
          <p className="mt-3 mx-auto" style={{ color: "#666", maxWidth: "520px", lineHeight: "1.7" }}>
            The principles that guide every decision, every interaction, and every solution we build.
          </p>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 overflow-x-auto">
          {values.map((value, i) => (
            <div
              key={value.name}
              className={`group rounded-2xl overflow-hidden transition-all duration-500 hover:shadow-2xl hover:-translate-y-2 ${
                visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
              style={{
                backgroundColor: "white",
                transitionDelay: `${i * 120}ms`,
              }}
            >
              {/* Image */}
              <div className="h-52 overflow-hidden relative">
                <img
                  src={value.image}
                  alt={value.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div
                  className="absolute inset-0"
                  style={{ background: "linear-gradient(to bottom, transparent 40%, rgba(14,84,48,0.85))" }}
                />
                <div className="absolute bottom-4 left-4 flex items-center gap-2">
                  <span className="text-2xl">{value.emoji}</span>
                  <span className="font-bold text-xl text-white">{value.name}</span>
                </div>
              </div>
              {/* Content */}
              <div className="p-5">
                <p className="text-sm leading-relaxed" style={{ color: "#555" }}>
                  {value.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
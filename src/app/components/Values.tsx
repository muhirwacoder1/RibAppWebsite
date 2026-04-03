import { useRef, useEffect, useState } from "react";
import { Link } from "react-router";
import lifeIcon from "../../assets/life.png";
import inclusionIcon from "../../assets/inclusion.png";
import vitalityIcon from "../../assets/vatality.png";
import upliftIcon from "../../assets/uplift.png";

const values = [
  {
    name: "Life",
    description: "Supporting dignity, wellbeing, and fuller lives through accessible rehabilitation care for all.",
    icon: lifeIcon,
    image: "/valiues/life.png",
  },
  {
    name: "Inclusion",
    description: "Expanding equal access, participation, and belonging in homes and communities across Rwanda.",
    icon: inclusionIcon,
    image: "/valiues/inclusivity.png",
  },
  {
    name: "Vitality",
    description: "Building strength, function, resilience, and the ability to thrive through evidence-based rehabilitation.",
    icon: vitalityIcon,
    image: "/valiues/vatality.png",
  },
  {
    name: "Uplift",
    description: "Empowering persons with disabilities and caregivers through capacity building and meaningful job opportunities.",
    icon: upliftIcon,
    image: "/valiues/uplift.png",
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
            className="inline-block text-sm md:text-base font-bold uppercase tracking-widest px-4 py-2 rounded-full mb-4"
            style={{ backgroundColor: "#82281a", color: "white" }}
          >
            Our Foundation
          </span>
          <h2 style={{ fontSize: "clamp(1.8rem, 3.5vw, 2.6rem)", fontWeight: 800, color: "#1a1a1a" }}>
            Our Values
          </h2>
          <p className="mt-3 mx-auto" style={{ color: "#111", maxWidth: "520px", lineHeight: "1.7" }}>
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
                  style={{ background: "linear-gradient(to bottom, transparent 40%, rgba(130,40,26,0.85))" }}
                />
                <div className="absolute bottom-4 left-4 flex items-center gap-2">
                  <img src={value.icon} alt={`${value.name} icon`} className="w-8 h-8 object-contain brightness-0 invert" />
                  <span className="font-bold text-xl text-white">{value.name}</span>
                </div>
              </div>
              {/* Content */}
              <div className="p-5">
                <p className="text-sm leading-relaxed" style={{ color: "#111" }}>
                  {value.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* 'More Values' Button */}
        <div 
          className={`mt-14 text-center transition-all duration-700 delay-300 ${
            visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
          }`}
        >
          <Link
            to="/values"
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full font-bold text-sm transition-all duration-300 hover:scale-105 shadow-md"
            style={{ backgroundColor: "transparent", color: "#82281a", border: "2px solid #82281a" }}
          >
            More Values
          </Link>
        </div>
      </div>
    </section>
  );
}
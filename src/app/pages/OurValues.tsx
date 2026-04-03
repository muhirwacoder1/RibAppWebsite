import { useEffect, useState } from "react";
import { Link } from "react-router";
import { CheckCircle2 } from "lucide-react";

const extendedValues = [
  {
    name: "Faith",
    description: "Guided by trust in God’s power and purpose.",
  },
  {
    name: "Compassion",
    description: "Serving with empathy, dignity, and care.",
  },
  {
    name: "Integrity",
    description: "Acting with honesty, ethics, and transparency.",
  },
  {
    name: "Excellence",
    description: "Working hard to deliver high-quality impact.",
  },
  {
    name: "Innovation",
    description: "Creating practical solutions for real needs.",
  },
  {
    name: "Transformation",
    description: "Driving meaningful and lasting change.",
  },
  {
    name: "Continuous Learning",
    description: "Growing through knowledge and improvement.",
  },
  {
    name: "Timeliness",
    description: "Acting with discipline and urgency.",
  },
  {
    name: "Accountability",
    description: "Taking responsibility for our work and outcomes.",
  },
];

export default function OurValues() {
  const [fadeIn, setFadeIn] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
    const timer = setTimeout(() => setFadeIn(true), 100);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div
      style={{ fontFamily: "'Century Gothic', 'AppleGothic', 'Nunito', sans-serif" }}
      className={`transition-all duration-700 pb-20 md:pb-32 ${fadeIn ? "opacity-100" : "opacity-0"}`}
    >
      {/* ═══════════════ HERO ═══════════════ */}
      <section className="relative overflow-hidden py-24 md:py-32" style={{ backgroundColor: "#82281a" }}>
        {/* Background elements */}
        <div
          className="absolute top-[-100px] right-[-100px] w-[500px] h-[500px] rounded-full opacity-10 blur-[80px]"
          style={{ backgroundColor: "#FFAA00" }}
        />
        <div
          className="absolute bottom-[-100px] left-[-100px] w-[300px] h-[300px] rounded-full opacity-5 blur-[50px]"
          style={{ backgroundColor: "white" }}
        />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center gap-6 mb-8 mt-4">
            <span
              className="inline-block px-5 py-2 rounded-full text-sm font-extrabold uppercase tracking-widest shadow-md"
              style={{ backgroundColor: "#b77c00", color: "white" }}
            >
              Our Foundation
            </span>
          </div>

          <h1
            className="font-extrabold leading-[1.1] mb-6"
            style={{ fontSize: "clamp(2.5rem, 6vw, 4.5rem)", maxWidth: "800px", color: "#FFAA00" }}
          >
            Our Core Values
          </h1>
          
          <p className="text-white/80 max-w-xl text-lg font-medium leading-relaxed">
            The principles that guide every decision, every interaction, and every solution we build.
          </p>
        </div>
        
        {/* Bottom curve */}
        <div className="absolute -bottom-1 left-0 right-0 h-16 md:h-24 bg-[#f5f5f5]" style={{ borderRadius: "100% 100% 0 0 / 100% 100% 0 0" }} />
      </section>

      {/* ═══════════════ VALUES GRID ═══════════════ */}
      <section className="bg-[#f5f5f5] pt-12 md:pt-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {extendedValues.map((val, i) => (
              <div 
                key={val.name}
                className="group relative p-6 md:p-8 rounded-3xl shadow-md transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl border border-white/5 flex flex-col items-start overflow-hidden"
                style={{ backgroundColor: "#82281a", transitionDelay: `${(i % 3) * 50}ms` }}
              >
                {/* Background decorative blob */}
                <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-white/5 rounded-full blur-3xl group-hover:scale-150 transition-transform duration-700" />

                <div 
                  className="w-12 h-12 rounded-2xl flex items-center justify-center mb-6 transition-transform duration-500 group-hover:scale-110 shadow-sm border"
                  style={{ backgroundColor: "rgba(255,170,0,0.15)", borderColor: "rgba(255,170,0,0.3)" }}
                >
                  <CheckCircle2 size={24} style={{ color: "#FFAA00" }} />
                </div>
                
                <h3 className="text-xl md:text-2xl font-extrabold mb-3 leading-tight transition-colors relative z-10" style={{ color: "#FFAA00" }}>
                  {val.name}
                </h3>
                
                <p className="font-medium leading-[1.7] text-base relative z-10" style={{ color: "rgba(255,255,255,0.85)" }}>
                  {val.description}
                </p>
                
                {/* Accent shape */}
                <div 
                  className="absolute left-0 bottom-8 w-1 h-8 rounded-r-full opacity-0 group-hover:opacity-100 transition-all duration-500"
                  style={{ backgroundColor: "#FFAA00" }}
                />
              </div>
            ))}
          </div>

          {/* Return button */}
          <div className="mt-16 text-center">
             <Link
                to="/"
                className="inline-flex items-center gap-2 px-8 py-4 rounded-full font-bold text-sm transition-all duration-300 hover:scale-105 shadow-xl"
                style={{ backgroundColor: "#82281a", color: "white" }}
              >
                Return to Home
              </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

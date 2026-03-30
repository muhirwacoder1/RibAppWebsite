import { useRef, useEffect, useState } from "react";
import { ArrowRight } from "lucide-react";
import certifiedIcon from "../../assets/6abee1f98aba492b416df1374fb8360112aa0e4b.png";
import mobileIcon from "../../assets/7071564a2667d6f428845ff22484600989ac047b.png";
import familyIcon from "../../assets/8b13dd5875b2821bfdad8166b4135028557e3454.png";
import communityIcon from "../../assets/d080b951469e222e0c306cee54ee37db0d487e2b.png";

export function WhoWeAre() {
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
      ref={ref}
      className="py-20 md:py-28"
      style={{ backgroundColor: "#fff5f5", fontFamily: "'Century Gothic', 'AppleGothic', 'Nunito', sans-serif" }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Text */}
          <div
            className={`transition-all duration-700 ${visible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-8"}`}
          >
            <span
              className="inline-block text-sm md:text-base font-bold uppercase tracking-widest px-4 py-2 rounded-full mb-4"
              style={{ backgroundColor: "#82281a", color: "#FFAA00" }}
            >
              Who We Are
            </span>
            <h2 className="mb-5" style={{ fontSize: "clamp(1.6rem, 3vw, 2.4rem)", fontWeight: 800, color: "#1a1a1a", lineHeight: 1.2 }}>
              Advancing Inclusive,{" "}
              <span style={{ color: "#82281a" }}>Home-Based Care</span>{" "}
              Across Africa
            </h2>
            <p className="mb-8" style={{ color: "#111", lineHeight: "1.8", fontSize: "1rem" }}>
              LIVU Care is a Rwanda-based digital rehabilitation organization advancing inclusive,
              home-based care through mobile technology, caregiver empowerment, and community
              support—helping people with disabilities live more independent, connected lives.
            </p>

            <div className="grid grid-cols-2 gap-4 mb-8">
              {[
                { icon: certifiedIcon, label: "Certified Therapists" },
                { icon: mobileIcon, label: "Mobile-First Platform" },
                { icon: familyIcon, label: "Family-Centered" },
                { icon: communityIcon, label: "Community-Driven" },
              ].map((item) => (
                <div
                  key={item.label}
                  className="flex items-center gap-3 p-3 rounded-xl"
                  style={{ backgroundColor: "#82281a" }}
                >
                  <img src={item.icon} alt={item.label} className="w-8 h-8 object-contain shrink-0" style={{ filter: "brightness(0) invert(1)" }} />
                  <span className="text-sm font-medium" style={{ color: "white" }}>{item.label}</span>
                </div>
              ))}
            </div>

            <a
              href="#team"
              onClick={(e) => { e.preventDefault(); document.querySelector("#team")?.scrollIntoView({ behavior: "smooth" }); }}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full font-semibold text-sm text-white transition-all duration-200 hover:opacity-90 hover:shadow-lg group"
              style={{ backgroundColor: "#82281a" }}
            >
              Meet Our Team
              <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </a>
          </div>

          {/* Image */}
          <div
            className={`relative transition-all duration-700 delay-200 ${visible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-8"}`}
          >
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1553777907-f5dbbbb44d7c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800"
                alt="LIVU Care team and community"
                className="w-full h-[460px] object-cover"
              />
            </div>
            {/* Floating stat */}
            <div
              className="absolute -top-5 -right-5 w-28 h-28 rounded-2xl flex flex-col items-center justify-center shadow-lg"
              style={{ backgroundColor: "#c9a84c" }}
            >
              <span className="text-white font-bold" style={{ fontSize: "1.6rem" }}>95%</span>
              <span className="text-white/90 text-xs text-center px-2 mt-1">Patient Satisfaction</span>
            </div>
            <div
              className="absolute -bottom-6 -left-6 w-32 h-32 rounded-full -z-10"
              style={{ backgroundColor: "#82281a", opacity: 0.15 }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
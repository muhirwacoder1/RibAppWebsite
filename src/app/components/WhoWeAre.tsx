import { useRef, useEffect, useState } from "react";
import { Link } from "react-router";
import { ArrowRight } from "lucide-react";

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
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-start">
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
              LIVU Care is a Rwanda-based digital rehabilitation organization advancing inclusive, home-based rehabilitation for persons with disabilities through mobile technology, caregiver empowerment, and community-centered support. We develop accessible rehabilitation solutions that help individuals continue care beyond the hospital, improve function and independence, and participate more fully in school, work, family, and community life. By combining rehabilitation expertise, digital innovation, and local community engagement, LIVU Care is redefining how rehabilitation is delivered in Africa: making it more accessible, affordable, and impactful for those who need it most.
            </p>

            <div className="flex flex-col gap-4 mb-8">
              {/* Mission Card */}
              <div
                className="flex items-start gap-4 p-5 rounded-2xl shadow-sm transition-all hover:-translate-y-1 hover:shadow-md"
                style={{ backgroundColor: "#b77c00" }}
              >
                <div className="w-12 h-12 rounded-full flex items-center justify-center shrink-0" style={{ backgroundColor: "rgba(255,255,255,0.15)" }}>
                  <img src="/target.png" alt="Mission" className="w-6 h-6 object-contain" style={{ filter: "brightness(0) invert(1)" }} />
                </div>
                <div>
                  <h3 className="text-lg font-bold mb-1.5" style={{ color: "white" }}>Our Mission</h3>
                  <p className="text-sm md:text-[0.95rem] leading-[1.6]" style={{ color: "rgba(255,255,255,0.95)" }}>
                    To empower persons with disabilities and their caregivers through accessible, home-based rehabilitation and inclusive support systems that strengthen health, participation, and dignity in everyday life.
                  </p>
                </div>
              </div>
            </div>

            <Link
              to="/team"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full font-semibold text-sm text-white transition-all duration-200 hover:opacity-90 hover:shadow-lg group"
              style={{ backgroundColor: "#82281a" }}
            >
              Meet Our Team
              <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          {/* Image & Vision */}
          <div
            className={`relative transition-all duration-700 delay-200 ${visible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-8"}`}
          >
            <div className="relative rounded-2xl overflow-hidden shadow-2xl mb-8">
              <img
                src="https://images.unsplash.com/photo-1553777907-f5dbbbb44d7c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800"
                alt="LIVU Care team and community"
                className="w-full h-[460px] object-cover"
              />
              {/* Floating stat */}
              <div
                className="absolute -top-5 -right-5 w-28 h-28 rounded-2xl flex flex-col items-center justify-center shadow-lg"
                style={{ backgroundColor: "#c9a84c" }}
              >
                <span className="text-white font-bold" style={{ fontSize: "1.6rem" }}>95%</span>
                <span className="text-white/90 text-xs text-center px-2 mt-1">Patient Satisfaction</span>
              </div>
            </div>

            {/* Vision Card (Moved here) */}
            <div
              className="flex items-start gap-4 p-5 rounded-2xl shadow-sm transition-all hover:-translate-y-1 hover:shadow-md"
              style={{ backgroundColor: "#b77c00" }}
            >
              <div className="w-12 h-12 rounded-full flex items-center justify-center shrink-0" style={{ backgroundColor: "rgba(255,255,255,0.15)" }}>
                <img src="/vision.png" alt="Vision" className="w-6 h-6 object-contain" style={{ filter: "brightness(0) invert(1)" }} />
              </div>
              <div>
                <h3 className="text-lg font-bold mb-1.5" style={{ color: "white" }}>Our Vision</h3>
                <p className="text-sm md:text-[0.95rem] leading-[1.6]" style={{ color: "rgba(255,255,255,0.95)" }}>
                  A future where every person in need of rehabilitation can access continuous, affordable, and community-based support and live, learn, work, and belong with dignity.
                </p>
              </div>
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
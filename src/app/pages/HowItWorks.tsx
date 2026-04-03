import { useEffect, useState } from "react";
import { Link } from "react-router";
import { ClipboardList, Stethoscope, FileSignature, Home, Phone } from "lucide-react";

export default function HowItWorks() {
  const [fadeIn, setFadeIn] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
    const timer = setTimeout(() => setFadeIn(true), 100);
    return () => clearTimeout(timer);
  }, []);

  const steps = [
    {
      num: "01",
      title: "Referral",
      description: "Join LIVU Care through hospital discharge, physiotherapy recommendation, or identified rehabilitation need.",
      icon: <ClipboardList size={28} className="text-[#FFAA00]" />
    },
    {
      num: "02",
      title: "Assessment",
      description: "We assess the person’s condition, function, environment, and support needs.",
      icon: <Stethoscope size={28} className="text-[#FFAA00]" />
    },
    {
      num: "03",
      title: "Personalized Plan",
      description: "A tailored rehabilitation plan is created based on individual goals and daily realities.",
      icon: <FileSignature size={28} className="text-[#FFAA00]" />
    },
    {
      num: "04",
      title: "Support at Home",
      description: "Families receive guided rehabilitation, caregiver training, and community-based support.",
      icon: <Home size={28} className="text-[#FFAA00]" />
    },
    {
      num: "05",
      title: "Follow-Up and Connection",
      description: "We provide teleconsultation, assistive device guidance, AI support, and peer community connection.",
      icon: <Phone size={28} className="text-[#FFAA00]" />
    }
  ];

  return (
    <div
      style={{ fontFamily: "'Century Gothic', 'AppleGothic', 'Nunito', sans-serif" }}
      className={`transition-all duration-700 pb-20 md:pb-32 ${fadeIn ? "opacity-100" : "opacity-0"}`}
    >
      {/* ═══════════════ HERO ═══════════════ */}
      <section className="relative overflow-hidden py-24 md:py-32" style={{ backgroundColor: "#82281a" }}>
        {/* Background elements */}
        <div
          className="absolute top-[-100px] left-[-100px] w-[500px] h-[500px] rounded-full opacity-10 blur-[80px]"
          style={{ backgroundColor: "#FFAA00" }}
        />
        <div
          className="absolute bottom-[-100px] right-[-100px] w-[300px] h-[300px] rounded-full opacity-5 blur-[50px]"
          style={{ backgroundColor: "white" }}
        />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center gap-6 mb-8 mt-4">
            <span
              className="inline-block px-5 py-2 rounded-full text-sm font-extrabold uppercase tracking-widest shadow-md"
              style={{ backgroundColor: "#b77c00", color: "white" }}
            >
              LIVU Process
            </span>
          </div>

          <h1
            className="font-extrabold leading-[1.1] mb-6"
            style={{ fontSize: "clamp(2.5rem, 6vw, 4.5rem)", maxWidth: "800px", color: "#FFAA00" }}
          >
            How LIVU Care Works
          </h1>
          
          <p className="text-white/80 max-w-xl text-lg font-medium leading-relaxed">
            A simple, connected approach to home-based rehabilitation and caregiver support.
          </p>
        </div>
        
        {/* Bottom curve */}
        <div className="absolute -bottom-1 left-0 right-0 h-16 md:h-24 bg-[#fffafa]" style={{ borderRadius: "100% 100% 0 0 / 100% 100% 0 0" }} />
      </section>

      {/* ═══════════════ PROCESS TIMELINE ═══════════════ */}
      <section className="bg-[#fffafa] pt-12 md:pt-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          
          {/* Vertical joining line for Desktop */}
          <div className="hidden md:block absolute left-[50px] top-6 bottom-32 w-1 bg-red-100/50 rounded-full"></div>

          <div className="flex flex-col gap-12 md:gap-16">
            {steps.map((step, i) => (
              <div 
                key={step.num}
                className="group relative flex flex-col md:flex-row items-start gap-6 md:gap-10 transition-all duration-700"
                style={{ transitionDelay: `${i * 100}ms` }}
              >
                {/* Number / Icon Node */}
                <div className="relative z-10 w-20 h-20 md:w-24 md:h-24 rounded-full bg-white shadow-xl border-4 border-red-50 flex flex-col items-center justify-center shrink-0 transition-transform duration-500 group-hover:scale-110 group-hover:border-[#FFAA00]/30 group-hover:shadow-[#82281a]/10">
                  <span className="font-extrabold text-2xl md:text-3xl" style={{ color: "#82281a" }}>{step.num}</span>
                </div>

                {/* Content Card */}
                <div className="flex-1 p-8 md:p-10 rounded-3xl shadow-md border border-white/5 transition-all duration-500 group-hover:-translate-y-2 group-hover:shadow-xl w-full relative overflow-hidden"
                     style={{ backgroundColor: "#82281a" }}>
                  
                  {/* Background decorative blob */}
                  <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-white/5 rounded-full blur-3xl group-hover:scale-150 transition-transform duration-700" />

                  <div className="flex items-center gap-4 mb-4 relative z-10">
                    <div className="w-12 h-12 rounded-2xl flex items-center justify-center border shadow-sm"
                         style={{ backgroundColor: "rgba(255,170,0,0.15)", borderColor: "rgba(255,170,0,0.3)" }}>
                      {step.icon}
                    </div>
                    <h3 className="text-xl md:text-2xl font-extrabold" style={{ color: "#FFAA00" }}>
                      {step.title}
                    </h3>
                  </div>
                  
                  <p className="font-medium leading-[1.8] text-base md:text-lg pl-[64px] relative z-10"
                     style={{ color: "rgba(255,255,255,0.85)" }}>
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-24 text-center">
            <Link
              to="/services"
              className="inline-flex items-center gap-3 px-10 py-5 rounded-full font-extrabold text-lg transition-all duration-300 hover:scale-105 active:scale-95 shadow-xl w-fit"
              style={{ backgroundColor: "#82281a", color: "white" }}
            >
              Explore Our Services Full Details
            </Link>
          </div>

        </div>
      </section>
    </div>
  );
}

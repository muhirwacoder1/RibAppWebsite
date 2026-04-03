import { useEffect, useState } from "react";
import { Link } from "react-router";
import { 
  Home, GraduationCap, Users, Brain, 
  MessageCircle, Video, Accessibility, 
  BarChart, UserPlus, Phone 
} from "lucide-react";

const serviceList = [
  {
    title: "Home-Based Rehabilitation Support",
    description: "We provide guided home-based rehabilitation programs that help persons with disabilities continue rehabilitation safely and consistently beyond the hospital. Our approach focuses on function, mobility, posture, independence, and participation in daily life, making rehabilitation more practical within the home and community environment.",
    icon: <Home size={32} />
  },
  {
    title: "Caregiver Training and Education",
    description: "We equip caregivers with the knowledge and skills they need to support rehabilitation confidently at home. This includes practical guidance on positioning, feeding, handling, safety, daily routines, and rehabilitation activities, helping caregivers provide better support while reducing stress and uncertainty.",
    icon: <GraduationCap size={32} />
  },
  {
    title: "Professional Caregiving Services",
    description: "LIVU Care trains caregivers and connects families to trained caregiving support when additional help is needed. This service is designed for families who require more structured, hands-on assistance to ensure consistent rehabilitation and quality daily care.",
    icon: <Users size={32} />
  },
  {
    title: "AI-Personalized Rehabilitation Guidance",
    description: "Our platform uses artificial intelligence to personalize rehabilitation guidance based on each user’s condition, progress, and functional needs. This helps make care more responsive and adaptive, while keeping physiotherapists and rehabilitation professionals in clinical control of the rehabilitation journey.",
    icon: <Brain size={32} />
  },
  {
    title: "AI Chat Support and Digital Guidance",
    description: "LIVU Care includes interactive digital support that helps caregivers and families access guidance, answers, and rehabilitation information more easily. This helps users navigate care with greater confidence and timely support.",
    icon: <MessageCircle size={32} />
  },
  {
    title: "Teleconsultation and Follow-Up",
    description: "Families can connect with rehabilitation professionals remotely for follow-up, guidance, and early intervention when concerns arise. This strengthens continuity of care and reduces the need to depend only on in-person hospital visits.",
    icon: <Video size={32} />
  },
  {
    title: "Assistive Device Support",
    description: "We provide guidance on affordable, locally appropriate assistive devices that can improve mobility, independence, positioning, and participation. LIVU Care also supports families in understanding what devices may be needed and how they can be used effectively.",
    icon: <Accessibility size={32} />
  },
  {
    title: "Empowerment and Capacity Building Programs",
    description: "Beyond rehabilitation, we are committed to empowering persons with disabilities and caregivers through learning, confidence-building, and practical support that strengthens independence, dignity, and resilience.",
    icon: <BarChart size={32} />
  },
  {
    title: "Peer Support and Community Engagement",
    description: "LIVU Care creates spaces where caregivers and families can connect, learn from one another, and work together toward shared improvement. Through both platform-based interaction and in-person engagement, we promote peer support, reduce isolation, and strengthen community-centered rehabilitation.",
    icon: <UserPlus size={28} className="text-[#82281a]" />
  }
];

export default function OurServices() {
  const [fadeIn, setFadeIn] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
    const timer = setTimeout(() => setFadeIn(true), 100);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div
      style={{ fontFamily: "'Century Gothic', 'AppleGothic', 'Nunito', sans-serif" }}
      className={`transition-all duration-700 ${fadeIn ? "opacity-100" : "opacity-0"}`}
    >
      {/* ═══════════════ HERO ═══════════════ */}
      <section className="relative overflow-hidden py-24 md:py-32 flex items-center" style={{ backgroundColor: "#82281a" }}>
        {/* Background blobs */}
        <div 
          className="absolute top-[-100px] left-[-100px] w-[500px] h-[500px] rounded-full opacity-10 blur-[80px]" 
          style={{ backgroundColor: "#FFAA00" }} 
        />
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center gap-6 mb-8 mt-4">
            <span
              className="inline-block px-5 py-2 rounded-full text-sm font-extrabold uppercase tracking-widest shadow-md"
              style={{ backgroundColor: "#b77c00", color: "white" }}
            >
              LIVU Care Framework
            </span>
          </div>

          <h1
            className="font-extrabold leading-[1.1] mb-6"
            style={{ fontSize: "clamp(2rem, 5vw, 3.5rem)", maxWidth: "1000px", color: "#FFAA00" }}
          >
            Integrated Rehabilitation and Caregiver Support Services
          </h1>
          <p className="text-white/80 max-w-xl text-lg font-medium leading-relaxed">
            Designed to make rehabilitation more accessible, continuous, and practical for persons with disabilities and their families.
          </p>
        </div>

        {/* Bottom curve */}
        <div className="absolute -bottom-1 left-0 right-0 h-16 md:h-24" style={{ background: "#fffafa", borderRadius: "100% 100% 0 0 / 100% 100% 0 0" }} />
      </section>

      {/* ═══════════════ INTRO SECTION ═══════════════ */}
      <section className="bg-[#fffafa] pt-8 pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center mb-20 bg-white p-8 md:p-12 rounded-[40px] shadow-xl shadow-gray-200/50 border border-red-50/50">
            <h2 className="text-2xl md:text-3xl font-extrabold mb-6" style={{ color: "#82281a" }}>What We Offer</h2>
            <p className="font-medium leading-[1.9] text-gray-700" style={{ fontSize: "1.1rem" }}>
              At LIVU Care, we provide integrated rehabilitation and caregiver support services designed to make rehabilitation more accessible, continuous, and practical for persons with disabilities and their families. Our services combine digital innovation, home-based care, professional support, and community-centered solutions to improve function, independence, and everyday participation.
            </p>
          </div>

          {/* ═══════════════ SERVICES LIST (HORIZONTAL) ═══════════════ */}
          <div className="flex flex-col gap-6 md:gap-8">
            {serviceList.map((service, i) => (
              <div 
                key={i}
                className="group relative p-6 md:p-8 rounded-[40px] shadow-lg transition-all duration-500 hover:-translate-y-1 hover:shadow-2xl border border-white/5 flex flex-col sm:flex-row items-center sm:items-start gap-6 md:gap-10 overflow-hidden"
                style={{ backgroundColor: "#82281a", transitionDelay: `${i * 50}ms` }}
              >
                {/* Background decorative blob */}
                <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-white/5 rounded-full blur-3xl group-hover:scale-150 transition-transform duration-700" />

                <div 
                  className="w-16 h-16 md:w-20 md:h-20 rounded-3xl flex items-center justify-center shrink-0 transition-transform duration-500 group-hover:scale-110 shadow-md border"
                  style={{ backgroundColor: "rgba(255,170,0,0.15)", borderColor: "rgba(255,170,0,0.3)" }}
                >
                  <div style={{ color: "#FFAA00" }}>
                    {service.icon}
                  </div>
                </div>
                
                <div className="flex-1 text-center sm:text-left relative z-10">
                  <h3 className="text-xl md:text-2xl font-extrabold mb-3 leading-tight" style={{ color: "#FFAA00" }}>
                    {service.title}
                  </h3>
                  <p className="font-medium leading-[1.7] text-sm md:text-base max-w-4xl" style={{ color: "rgba(255,255,255,0.85)" }}>
                    {service.description}
                  </p>
                </div>

                {/* Accent line on the left */}
                <div 
                  className="absolute left-0 top-1/2 -translate-y-1/2 w-1.5 h-1/2 rounded-r-full transition-all duration-300 opacity-0 group-hover:opacity-100"
                  style={{ backgroundColor: "#FFAA00" }}
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════ CTA SECTION ═══════════════ */}
      <section className="py-20 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div 
            className="rounded-[50px] p-10 md:p-16 text-center text-white relative overflow-hidden shadow-2xl flex flex-col items-center gap-8"
            style={{ backgroundColor: "#82281a" }}
          >
            {/* Background elements */}
            <div className="absolute top-0 left-0 w-full h-full opacity-10 bg-[radial-gradient(circle_at_center,_#FFAA00_0%,_transparent_70%)]" />

            <div className="relative z-10">
              <h2 className="text-3xl md:text-4xl font-extrabold mb-4">Ready to Start Recovery?</h2>
              <p className="text-white/80 max-w-lg mx-auto font-medium">Join families across Rwanda who are already transforming their lives through home-based, digital-first rehabilitation.</p>
            </div>
            
            <a 
              href="mailto:contact@livu.care"
              className="relative z-10 flex items-center gap-3 px-10 py-5 rounded-full font-extrabold text-lg transition-all duration-300 hover:scale-105 active:scale-95 shadow-xl w-fit"
              style={{ backgroundColor: "#FFAA00", color: "#82281a" }}
            >
              <Phone size={22} />
              Book a Consultation
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}

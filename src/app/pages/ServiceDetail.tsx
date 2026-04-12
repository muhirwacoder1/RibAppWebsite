import { useEffect, useState } from "react";
import { useParams, Link } from "react-router";
import { ArrowLeft, ArrowRight, CheckCircle, Phone, Mail, ChevronRight } from "lucide-react";

/* ── Extended service data ─────────────────────────────────────────── */
const servicesData: Record<
  string,
  {
    title: string;
    tagline: string;
    heroImage: string;
    description: string;
    highlights: string[];
    details: { heading: string; text: string }[];
    cta: string;
  }
> = {
  "digital-rehabilitation": {
    title: "Digital Rehabilitation",
    tagline: "Recovery at your fingertips — anytime, anywhere.",
    heroImage: "/SERVISES/image-6.png",
    description:
      "Our flagship digital rehabilitation platform brings world-class physiotherapy to your smartphone. Through guided video exercises, AI-powered progress tracking, and live consultations with certified therapists, patients can recover safely from the comfort of their own home. Whether you're managing a chronic condition or recovering from surgery, LIVU Care's technology-driven approach ensures consistent, measurable outcomes.",
    highlights: [
      "Certified physiotherapy exercise library with video guidance",
      "Real-time progress tracking & personalized recovery plans",
      "Secure video consultations with licensed therapists",
      "Accessible from any smartphone — no special equipment needed",
      "Multi-language support including Kinyarwanda & English",
    ],
    details: [
      {
        heading: "How It Works",
        text: "After an initial assessment by a licensed therapist, patients receive a customized rehabilitation plan delivered through our mobile app. Each session includes step-by-step video instructions, automatic progress logging, and optional live check-ins to ensure correct form and steady improvement.",
      },
      {
        heading: "Who It's For",
        text: "Anyone recovering from orthopedic surgery, stroke, sports injuries, or managing chronic musculoskeletal conditions. Our programs are designed for all ages and ability levels, with special attention to accessibility for people with disabilities.",
      },
    ],
    cta: "Download the LIVU Care app and start your recovery journey today.",
  },
  "home-based-care": {
    title: "Home-Based Care",
    tagline: "Expert rehabilitation, delivered to your doorstep.",
    heroImage: "/SERVISES/image-4.png",
    description:
      "Our Home-Based Care program dispatches qualified rehabilitation specialists directly to patients' homes across Rwanda. We understand that comfort and familiarity accelerate healing — that's why our team brings professional-grade care to your living room. From post-operative recovery to long-term disability support, every session is tailored to the patient's unique needs and living environment.",
    highlights: [
      "In-home visits by certified physiotherapists & occupational therapists",
      "Personalized treatment plans adapted to home environments",
      "Regular progress reports shared with family & referring physicians",
      "Assistive device recommendations & home modification guidance",
      "Flexible scheduling including weekends and evenings",
    ],
    details: [
      {
        heading: "Our Approach",
        text: "Each home-based care program begins with a comprehensive home assessment. Our therapists evaluate the patient's living space, identify potential safety risks, and design a rehabilitation plan that seamlessly integrates into daily routines. We believe healing happens faster when patients feel safe and supported.",
      },
      {
        heading: "Coverage Areas",
        text: "Currently serving Kigali, Huye, Musanze, and Rubavu with plans to expand nationwide. Our mobile teams are equipped with portable rehabilitation equipment to deliver hospital-quality care in any setting.",
      },
    ],
    cta: "Schedule a home visit and experience personalized care in your own space.",
  },
  "caregiver-empowerment": {
    title: "Caregiver Empowerment",
    tagline: "Equipping caregivers with confidence and competence.",
    heroImage: "/SERVISES/image-3.png",
    description:
      "Behind every recovery story is a dedicated caregiver. Our Caregiver Empowerment program provides structured, certified training to family members and professional caregivers, giving them the skills and knowledge to support rehabilitation between clinical sessions. From safe patient handling to emotional wellness techniques, we transform caregivers into confident partners in the healing journey.",
    highlights: [
      "Accredited caregiver certification programs",
      "Hands-on training in patient handling, mobility & hygiene",
      "Mental health & burnout prevention workshops for caregivers",
      "Ongoing mentorship and community support network",
      "Digital learning modules accessible via mobile phone",
    ],
    details: [
      {
        heading: "Training Curriculum",
        text: "Our comprehensive curriculum covers patient transfer techniques, basic physiotherapy exercises, wound care fundamentals, nutrition for recovery, and emotional first aid. Courses are available in-person, online, and in a blended format to accommodate different schedules and learning preferences.",
      },
      {
        heading: "Impact",
        text: "Trained caregivers report a 75% increase in confidence levels and are able to extend the benefits of clinical rehabilitation into everyday life. Patients supported by trained caregivers show faster recovery times and reduced readmission rates.",
      },
    ],
    cta: "Enroll in our caregiver training program and become a certified rehabilitation partner.",
  },
  "online-consultation": {
    title: "Online Consultation",
    tagline: "Professional healthcare guidance — one tap away.",
    heroImage: "/SERVISES/image-5.png",
    description:
      "Breaking geographic barriers, our Online Consultation service connects patients in rural and underserved communities with licensed therapists and healthcare professionals through secure, high-quality video calls. Whether you need an initial assessment, a follow-up session, or specialist advice, our telehealth platform delivers timely, professional care without the need to travel.",
    highlights: [
      "HIPAA-compliant secure video consultations",
      "Access to multidisciplinary specialists across Rwanda",
      "Prescription and referral services via the platform",
      "Chat-based follow-up support between appointments",
      "Low-bandwidth optimized for rural internet connections",
    ],
    details: [
      {
        heading: "Technology",
        text: "Built with low-bandwidth environments in mind, our telehealth platform delivers smooth video consultations even on 2G/3G connections. End-to-end encryption ensures patient privacy, while our smart scheduling system minimizes wait times and maximizes therapist availability.",
      },
      {
        heading: "Specialist Network",
        text: "Our growing network includes physiotherapists, occupational therapists, speech-language pathologists, psychologists, and rehabilitation medicine physicians — all licensed and experienced in telehealth delivery.",
      },
    ],
    cta: "Book your first online consultation and access expert care from anywhere.",
  },
  "assistive-devices": {
    title: "Assistive Devices",
    tagline: "High-quality rehabilitation equipment for independent living.",
    heroImage: "/SERVISES/assistive-devices.png",
    description:
      "We provide access to a wide range of modern, durable assistive devices designed to support mobility and daily functioning. From customized wheelchairs and ergonomic crutches to specialized prosthetics, our devices are carefully selected to meet international quality standards while remaining accessible to African households.",
    highlights: [
      "Custom-fitted wheelchairs and mobility aids",
      "Modern, lightweight crutches and walkers",
      "Specialized prosthetics and orthotics",
      "Maintenance and repair support services",
      "Professional fitting and usage training",
    ],
    details: [
      {
        heading: "Quality & Durability",
        text: "All our assistive devices are sourced from trusted manufacturers, ensuring long-lasting durability even in challenging environments. We prioritize lightweight, ergonomic designs that maximize patient comfort and independence.",
      },
      {
        heading: "Expert Fitting",
        text: "Providing an assistive device is only the first step. Our rehabilitation specialists conduct thorough assessments to ensure every device is perfectly fitted to the patient's unique biomechanics and lifestyle needs.",
      },
    ],
    cta: "Explore our catalog of assistive devices and find the right support for your needs.",
  },
};

const serviceKeys = Object.keys(servicesData);

export default function ServiceDetail() {
  const { slug } = useParams();
  const [fadeIn, setFadeIn] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
    setFadeIn(false);
    const timer = setTimeout(() => setFadeIn(true), 50);
    return () => clearTimeout(timer);
  }, [slug]);

  const service = slug ? servicesData[slug] : null;

  if (!service) {
    return (
      <div
        className="min-h-screen flex flex-col items-center justify-center pt-32 pb-20"
        style={{ backgroundColor: "#f5f5f5", fontFamily: "'Century Gothic', 'AppleGothic', 'Nunito', sans-serif" }}
      >
        <h2 className="text-3xl font-extrabold mb-4" style={{ color: "#1a1a1a" }}>
          Service Not Found
        </h2>
        <Link
          to="/#services"
          className="font-bold text-sm px-6 py-3 rounded-full transition-all hover:shadow-lg"
          style={{ backgroundColor: "#82281a", color: "white" }}
        >
          Back to Services
        </Link>
      </div>
    );
  }

  // Find next/prev service for navigation
  const currentIndex = serviceKeys.indexOf(slug!);
  const prevSlug = currentIndex > 0 ? serviceKeys[currentIndex - 1] : null;
  const nextSlug = currentIndex < serviceKeys.length - 1 ? serviceKeys[currentIndex + 1] : null;

  return (
    <div
      style={{ fontFamily: "'Century Gothic', 'AppleGothic', 'Nunito', sans-serif" }}
      className={`transition-all duration-700 ${fadeIn ? "opacity-100" : "opacity-0"}`}
    >
      {/* ═══════════════ HERO ═══════════════ */}
      <section className="relative overflow-hidden" style={{ minHeight: "85vh" }}>
        {/* Background image */}
        <div className="absolute inset-0">
          <img
            src={service.heroImage}
            alt={service.title}
            className="w-full h-full object-cover"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(135deg, rgba(130,40,26,0.92) 0%, rgba(130,40,26,0.7) 40%, rgba(0,0,0,0.5) 100%)",
            }}
          />
        </div>

        {/* Decorative dots */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage: "radial-gradient(circle, rgba(255,255,255,0.07) 1px, transparent 1px)",
            backgroundSize: "30px 30px",
          }}
        />

        {/* Content */}
        <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col justify-end" style={{ minHeight: "85vh", paddingBottom: "80px" }}>
          {/* Back button */}
          <Link
            to="/#services"
            className="inline-flex items-center gap-2 mb-10 text-white/70 hover:text-[#FFAA00] transition-colors w-fit"
          >
            <ArrowLeft className="w-5 h-5" />
            <span className="font-semibold text-sm">Back to Services</span>
          </Link>

          {/* Badge */}
          <span
            className="inline-block px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest mb-6 w-fit"
            style={{ backgroundColor: "rgba(255,170,0,0.2)", color: "#FFAA00" }}
          >
            Our Services
          </span>

          <h1
            className="text-white font-extrabold leading-[1.1] mb-6"
            style={{ fontSize: "clamp(2.4rem, 6vw, 4.5rem)", maxWidth: "700px" }}
          >
            {service.title}
          </h1>

          <p
            className="text-white/80 text-lg md:text-xl font-medium mb-10"
            style={{ maxWidth: "550px", lineHeight: "1.7" }}
          >
            {service.tagline}
          </p>
        </div>

        {/* Bottom curved edge */}
        <div className="absolute bottom-0 left-0 right-0 h-16 md:h-24" style={{ background: "white", borderRadius: "40px 40px 0 0" }} />
      </section>

      {/* ═══════════════ OVERVIEW ═══════════════ */}
      <section className="bg-white py-16 md:py-24">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 lg:gap-16">
            {/* Description block */}
            <div className="lg:col-span-3">
              <span
                className="inline-block text-xs font-bold uppercase tracking-widest px-3 py-1.5 rounded-full mb-6"
                style={{ backgroundColor: "#fff5f5", color: "#82281a" }}
              >
                Overview
              </span>
              <p className="text-lg leading-[1.9]" style={{ color: "#333" }}>
                {service.description}
              </p>
            </div>

            {/* Highlights checklist */}
            <div className="lg:col-span-2">
              <div
                className="rounded-2xl p-8"
                style={{ backgroundColor: "#faf6f5", border: "1px solid #fff5f5" }}
              >
                <h3 className="font-bold mb-6" style={{ color: "#82281a", fontSize: "1.05rem" }}>
                  Key Features
                </h3>
                <ul className="space-y-4">
                  {service.highlights.map((item, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <CheckCircle
                        className="w-5 h-5 shrink-0 mt-0.5"
                        style={{ color: "#FFAA00" }}
                      />
                      <span className="text-sm leading-relaxed" style={{ color: "#444" }}>
                        {item}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════ DETAILS CARDS ═══════════════ */}
      <section className="py-16 md:py-24" style={{ backgroundColor: "#f5f5f5" }}>
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {service.details.map((detail, i) => (
              <div
                key={i}
                className="rounded-2xl p-8 md:p-10 transition-all duration-300 hover:shadow-xl hover:-translate-y-1"
                style={{ backgroundColor: "white" }}
              >
                <div
                  className="w-12 h-12 rounded-2xl flex items-center justify-center mb-6"
                  style={{ backgroundColor: i === 0 ? "#82281a" : "#FFAA00" }}
                >
                  <span className="text-white font-extrabold text-lg">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </div>
                <h3 className="font-bold text-xl mb-4" style={{ color: "#1a1a1a" }}>
                  {detail.heading}
                </h3>
                <p className="leading-[1.85]" style={{ color: "#555", fontSize: "0.95rem" }}>
                  {detail.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════ CTA BANNER ═══════════════ */}
      <section className="relative overflow-hidden py-20 md:py-28" style={{ backgroundColor: "#82281a" }}>
        {/* Decorative circles */}
        <div
          className="absolute -top-20 -right-20 w-80 h-80 rounded-full opacity-10"
          style={{ backgroundColor: "#FFAA00" }}
        />
        <div
          className="absolute -bottom-10 -left-10 w-60 h-60 rounded-full opacity-5"
          style={{ backgroundColor: "white" }}
        />

        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2
            className="text-white font-extrabold mb-6"
            style={{ fontSize: "clamp(1.8rem, 4vw, 2.8rem)" }}
          >
            Ready to Get Started?
          </h2>
          <p
            className="mx-auto mb-10 text-lg"
            style={{ color: "rgba(255,255,255,0.75)", maxWidth: "500px", lineHeight: "1.8" }}
          >
            {service.cta}
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="tel:+250788000000"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-full font-bold text-sm transition-all hover:scale-105 hover:shadow-xl"
              style={{ backgroundColor: "#FFAA00", color: "#82281a" }}
            >
              <Phone className="w-4 h-4" />
              Call Us Now
            </a>
            <a
              href="mailto:support@livucare.rw"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-full font-bold text-sm transition-all hover:scale-105"
              style={{ border: "2px solid rgba(255,255,255,0.3)", color: "white" }}
            >
              <Mail className="w-4 h-4" />
              Send Email
            </a>
          </div>
        </div>
      </section>

      {/* ═══════════════ NAV BETWEEN SERVICES ═══════════════ */}
      <section className="bg-white py-12">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {prevSlug ? (
              <Link
                to={`/services/${prevSlug}`}
                className="group flex items-center gap-3 transition-all hover:-translate-x-1"
              >
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center transition-colors"
                  style={{ border: "2px solid #fff5f5" }}
                >
                  <ArrowLeft className="w-4 h-4" style={{ color: "#82281a" }} />
                </div>
                <div>
                  <p className="text-xs uppercase tracking-wider font-semibold" style={{ color: "#999" }}>
                    Previous
                  </p>
                  <p className="font-bold text-sm" style={{ color: "#1a1a1a" }}>
                    {servicesData[prevSlug].title}
                  </p>
                </div>
              </Link>
            ) : (
              <div />
            )}

            <Link
              to="/#services"
              className="hidden md:flex items-center gap-2 text-xs font-bold uppercase tracking-wider transition-colors hover:text-[#FFAA00]"
              style={{ color: "#999" }}
            >
              <span>All Services</span>
              <ChevronRight className="w-3 h-3" />
            </Link>

            {nextSlug ? (
              <Link
                to={`/services/${nextSlug}`}
                className="group flex items-center gap-3 text-right transition-all hover:translate-x-1"
              >
                <div>
                  <p className="text-xs uppercase tracking-wider font-semibold" style={{ color: "#999" }}>
                    Next
                  </p>
                  <p className="font-bold text-sm" style={{ color: "#1a1a1a" }}>
                    {servicesData[nextSlug].title}
                  </p>
                </div>
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center transition-colors"
                  style={{ border: "2px solid #fff5f5" }}
                >
                  <ArrowRight className="w-4 h-4" style={{ color: "#82281a" }} />
                </div>
              </Link>
            ) : (
              <div />
            )}
          </div>
        </div>
      </section>
    </div>
  );
}

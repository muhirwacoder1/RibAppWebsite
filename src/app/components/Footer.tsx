import { useState } from "react";
import { Facebook, Twitter, Linkedin, Instagram, MapPin, Mail, Phone, ArrowRight } from "lucide-react";

const quickLinks = [
  { label: "Home", href: "#home" },
  { label: "Services", href: "#services" },
  { label: "About", href: "#about" },
  { label: "Blogs", href: "#blogs" },
  { label: "Team", href: "#team" },
];

const socials = [
  { icon: "/icons8-gmail-48.png", label: "Gmail", href: "mailto:info@livucare.rw" },
  { icon: "/icons8-x-50.png", label: "X (Twitter)", href: "#" },
  { icon: "/icons8-linkedin-48.png", label: "LinkedIn", href: "#" },
  { icon: "/icons8-instagram-24.png", label: "Instagram", href: "#" },
];

export function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleScroll = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setEmail("");
    }
  };

  return (
    <footer
      id="footer"
      style={{
        backgroundColor: "#0e5430",
        fontFamily: "'Century Gothic', 'AppleGothic', 'Nunito', sans-serif",
      }}
    >
      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">

          {/* Column 1: Brand */}
          <div>
            {/* Logo */}
            <div className="flex items-center gap-2 mb-4">
              <div
                className="w-9 h-9 rounded-full flex items-center justify-center"
                style={{ backgroundColor: "rgba(255,255,255,0.15)" }}
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                  <path
                    d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm-1-13h2v6h-2zm0 8h2v2h-2z"
                    fill="white"
                  />
                </svg>
              </div>
              <span className="text-xl font-bold text-white">
                LIVU <span style={{ color: "#c9a84c" }}>Care</span>
              </span>
            </div>
            <p className="text-sm mb-6" style={{ color: "rgba(255,255,255,0.7)", lineHeight: "1.8" }}>
              Transforming home rehabilitation through digital innovation across Africa—empowering
              people with disabilities to live with dignity and independence.
            </p>
            {/* Social Icons */}
            <div className="flex gap-3">
              {socials.map(({ icon, label, href }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="w-9 h-9 rounded-full flex items-center justify-center transition-all duration-200 hover:scale-110"
                  style={{ backgroundColor: "rgba(255,255,255,0.12)" }}
                  onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "#c9a84c")}
                  onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "rgba(255,255,255,0.12)")}
                >
                  <img src={icon} alt={label} className="w-5 h-5 object-contain" />
                </a>
              ))}
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h4
              className="font-bold mb-5 uppercase tracking-wider text-xs"
              style={{ color: "#c9a84c" }}
            >
              Quick Links
            </h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    onClick={(e) => { e.preventDefault(); handleScroll(link.href); }}
                    className="flex items-center gap-2 text-sm transition-all duration-200 hover:translate-x-1"
                    style={{ color: "rgba(255,255,255,0.75)" }}
                    onMouseEnter={(e) => (e.currentTarget.style.color = "white")}
                    onMouseLeave={(e) => (e.currentTarget.style.color = "rgba(255,255,255,0.75)")}
                  >
                    <ArrowRight size={12} />
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Contact */}
          <div>
            <h4
              className="font-bold mb-5 uppercase tracking-wider text-xs"
              style={{ color: "#c9a84c" }}
            >
              Contact Us
            </h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin size={16} className="mt-0.5 shrink-0" style={{ color: "#c9a84c" }} />
                <span className="text-sm" style={{ color: "rgba(255,255,255,0.75)", lineHeight: "1.7" }}>
                  Kigali, Rwanda
                </span>
              </li>
              <li className="flex items-start gap-3">
                <img src="/icons8-gmail-48.png" alt="Email" className="w-4 h-4 mt-0.5 shrink-0 object-contain" />
                <a
                  href="mailto:info@livucare.rw"
                  className="text-sm transition-colors"
                  style={{ color: "rgba(255,255,255,0.75)" }}
                  onMouseEnter={(e) => (e.currentTarget.style.color = "white")}
                  onMouseLeave={(e) => (e.currentTarget.style.color = "rgba(255,255,255,0.75)")}
                >
                  info@livucare.rw
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Phone size={16} className="mt-0.5 shrink-0" style={{ color: "#c9a84c" }} />
                <a
                  href="tel:+250788000000"
                  className="text-sm transition-colors"
                  style={{ color: "rgba(255,255,255,0.75)" }}
                  onMouseEnter={(e) => (e.currentTarget.style.color = "white")}
                  onMouseLeave={(e) => (e.currentTarget.style.color = "rgba(255,255,255,0.75)")}
                >
                  +250 788 000 000
                </a>
              </li>
            </ul>
          </div>

          {/* Column 4: Newsletter */}
          <div>
            <h4
              className="font-bold mb-5 uppercase tracking-wider text-xs"
              style={{ color: "#c9a84c" }}
            >
              Stay Updated
            </h4>
            <p className="text-sm mb-4" style={{ color: "rgba(255,255,255,0.75)", lineHeight: "1.7" }}>
              Subscribe to our newsletter for the latest updates on digital rehabilitation in Rwanda.
            </p>
            {subscribed ? (
              <div
                className="flex items-center gap-2 px-4 py-3 rounded-xl text-sm font-medium"
                style={{ backgroundColor: "rgba(201,168,76,0.2)", color: "#c9a84c" }}
              >
                ✓ Thank you for subscribing!
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="flex flex-col gap-3">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Your email address"
                  required
                  className="px-4 py-3 rounded-xl text-sm outline-none w-full"
                  style={{
                    backgroundColor: "rgba(255,255,255,0.12)",
                    color: "white",
                    border: "1px solid rgba(255,255,255,0.2)",
                  }}
                  onFocus={(e) => (e.currentTarget.style.border = "1px solid #c9a84c")}
                  onBlur={(e) => (e.currentTarget.style.border = "1px solid rgba(255,255,255,0.2)")}
                />
                <button
                  type="submit"
                  className="px-5 py-3 rounded-xl text-sm font-semibold transition-all duration-200 hover:opacity-90"
                  style={{ backgroundColor: "#c9a84c", color: "white" }}
                >
                  Subscribe
                </button>
              </form>
            )}
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div
        className="border-t"
        style={{ borderColor: "rgba(255,255,255,0.12)" }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-sm" style={{ color: "rgba(255,255,255,0.55)" }}>
            © 2025 LIVU Care. All rights reserved.
          </p>
          <div className="flex gap-5">
            {["Privacy Policy", "Terms of Service", "Accessibility"].map((item) => (
              <a
                key={item}
                href="#"
                className="text-xs transition-colors"
                style={{ color: "rgba(255,255,255,0.5)" }}
                onMouseEnter={(e) => (e.currentTarget.style.color = "white")}
                onMouseLeave={(e) => (e.currentTarget.style.color = "rgba(255,255,255,0.5)")}
              >
                {item}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}

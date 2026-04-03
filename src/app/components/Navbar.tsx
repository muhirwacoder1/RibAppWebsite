import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { useLocation, useNavigate } from "react-router";

const navLinks = [
  { label: "Home", href: "/#home" },
  { label: "Services", href: "/services" },
  { label: "About", href: "/about" },
  { label: "Blogs", href: "/#blogs" },
  { label: "Team", href: "/team" },
];

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (href: string) => {
    setIsOpen(false);
    
    // Check if it's a page and not a hash
    if (href.startsWith('/') && !href.includes('#')) {
      navigate(href);
      return;
    }
    
    // It's a hash, like /#home or just #home
    const hash = href.split('#')[1];
    if (!hash) return;
    
    if (location.pathname !== '/') {
      navigate('/#' + hash);
    } else {
      const el = document.getElementById(hash);
      if (el) el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? "p-4" : "p-0"}`}>
      <nav
        className={`mx-auto transition-all duration-300 ${
          scrolled 
            ? "bg-white shadow-lg rounded-[50px] max-w-7xl px-4 sm:px-6 lg:px-8" 
            : "bg-transparent max-w-7xl px-4 sm:px-6 lg:px-8 w-full"
        }`}
        style={{ fontFamily: "'Century Gothic', 'AppleGothic', 'Nunito', sans-serif" }}
      >
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <a
            href="#home"
            onClick={(e) => { e.preventDefault(); handleNavClick("#home"); }}
            className="flex items-center gap-2 group"
          >
            <img 
              src="/logorbapp.jpeg" 
              alt="LIVU Care Logo" 
              className="h-10 w-auto md:h-12 object-contain transition-transform duration-300 group-hover:scale-105"
            />
          </a>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={(e) => { e.preventDefault(); handleNavClick(link.href); }}
                className="text-sm font-medium transition-colors duration-300 relative group hover:opacity-80"
                style={{ color: scrolled ? "#1a1a1a" : "white" }}
              >
                {link.label}
                <span
                  className="absolute -bottom-1 left-0 w-0 h-0.5 group-hover:w-full transition-all duration-300"
                  style={{ backgroundColor: scrolled ? "#82281a" : "white" }}
                />
              </a>
            ))}
          </div>

          {/* CTA */}
          <div className="hidden md:block">
            <a
              href="#contact"
              onClick={(e) => { e.preventDefault(); handleNavClick("#footer"); }}
              className="px-5 py-2.5 rounded-full text-sm font-semibold transition-all duration-300 hover:opacity-90 hover:shadow-lg"
              style={{ backgroundColor: "#82281a", color: "white" }}
            >
              Contact Us
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2 rounded-lg transition-colors duration-300"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu"
            style={{ color: scrolled ? "#82281a" : "white" }}
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer */}
      <div
        className={`md:hidden mx-auto max-w-7xl overflow-hidden transition-all duration-300 relative ${
          isOpen ? "max-h-96 opacity-100 shadow-xl" : "max-h-0 opacity-0"
        }`}
        style={{ 
          backgroundColor: scrolled ? "white" : "rgba(255,255,255,0.95)", 
          borderBottomLeftRadius: "1rem", borderBottomRightRadius: "1rem" 
        }}
      >
        <div className="px-6 py-4 flex flex-col gap-4">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={(e) => { e.preventDefault(); handleNavClick(link.href); }}
              className="text-base font-medium py-2 border-b border-gray-100/50"
              style={{ color: "#1a1a1a" }}
            >
              {link.label}
            </a>
          ))}
          <a
            href="#contact"
            onClick={(e) => { e.preventDefault(); handleNavClick("#footer"); }}
            className="mt-2 px-5 py-3 rounded-full text-sm font-semibold text-white text-center"
            style={{ backgroundColor: "#82281a" }}
          >
            Contact Us
          </a>
        </div>
      </div>
    </div>
  );
}

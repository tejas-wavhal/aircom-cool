"use client";

import { useState, useEffect } from "react";
import { Menu, X, Snowflake, Phone } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [showBanner, setShowBanner] = useState(true);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", to: "home" },
    { name: "About", to: "about" },
    { name: "Services", to: "services" },
    { name: "Testimonials", to: "testimonials" },
    { name: "Contact", to: "contact" },
  ];

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 100;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
    }
    setIsOpen(false);
  };

  return (
    <>
      {/* Top Banner */}
      {showBanner && (
        <div className="fixed top-0 left-0 w-full bg-primary text-white z-[60] py-[0.6rem] px-4 shadow-md">
          <div className="container mx-auto flex items-center justify-between">
            <div className="flex items-center gap-2 text-sm md:text-base">
              <Phone size={18} className="animate-pulse" />
              <span className="font-medium">
                Call us now: <a href="tel:+917841959779" className="font-bold hover:underline">+91 7841959779</a>
              </span>
            </div>
            <button
              onClick={() => setShowBanner(false)}
              className="p-1 hover:bg-white/20 rounded-full transition-colors"
              aria-label="Close banner"
            >
              <X size={18} />
            </button>
          </div>
        </div>
      )}

      {/* Navbar */}
      <nav
        className={cn(
          "fixed left-0 w-full z-50 transition-all duration-300 border-b border-transparent",
          scrolled
            ? "bg-white/80 backdrop-blur-md shadow-sm border-gray-200 py-3"
            : "bg-transparent py-5",
          showBanner ? "top-[44px]" : "top-0"
        )}
      >
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <div
              className="flex items-center gap-2 cursor-pointer"
              onClick={() => scrollToSection("home")}
            >
              <div className="bg-primary p-1.5 rounded-lg text-white">
                <Snowflake size={24} strokeWidth={2.5} />
              </div>
              <span className={cn(
                "font-display font-bold text-2xl tracking-tight transition-colors",
                scrolled ? "text-slate-900" : "text-slate-900 md:text-white"
              )}>
                Aircom<span className="text-primary">Cool</span>
              </span>
            </div>

            {/* Desktop Nav */}
            <div className="hidden md:flex items-center gap-8">
              {navLinks.map((link) => (
                <button
                  key={link.name}
                  onClick={() => scrollToSection(link.to)}
                  className={cn(
                    "text-sm font-medium cursor-pointer transition-colors hover:text-primary",
                    scrolled ? "text-slate-600" : "text-white/90 hover:text-white"
                  )}
                >
                  {link.name}
                </button>
              ))}
              <Button
                size="sm"
                onClick={() => scrollToSection("contact")}
                className={cn(
                  "font-semibold rounded-full px-6",
                  scrolled ? "bg-primary text-white" : "bg-white text-primary hover:bg-white/90"
                )}
              >
                Book Now
              </Button>
            </div>

            {/* Mobile Menu Button */}
            <div className="md:hidden">
              <button
                onClick={() => setIsOpen(!isOpen)}
                className={cn(
                  "p-2 rounded-md transition-colors",
                  scrolled ? "text-slate-900" : "text-white"
                )}
              >
                {isOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Nav Dropdown */}
        {isOpen && (
          <div className="md:hidden absolute top-full left-0 w-full bg-white border-b border-gray-100 shadow-xl animate-in slide-in-from-top-5">
            <div className="flex flex-col p-4 space-y-4">
              {navLinks.map((link) => (
                <button
                  key={link.name}
                  onClick={() => scrollToSection(link.to)}
                  className="text-lg font-medium text-slate-700 hover:text-primary py-2 px-4 rounded-lg hover:bg-slate-50 text-left"
                >
                  {link.name}
                </button>
              ))}
              <Button
                className="w-full mt-4 bg-primary rounded-full"
                onClick={() => scrollToSection("contact")}
              >
                Book Service
              </Button>
            </div>
          </div>
        )}
      </nav>
    </>
  );
}

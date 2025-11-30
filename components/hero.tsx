"use client";

import { ChevronDown } from "lucide-react";

export default function Hero() {
  const scrollToContact = () => {
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  };

  const scrollToMembership = () => {
    document.getElementById("membership")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center pt-16 overflow-hidden"
      style={{
        backgroundImage:
          "url(/placeholder.svg?height=1080&width=1920&query=wellness-clinic-serene-botanical-background)",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundAttachment: "fixed",
      }}
    >
      {/* Stronger Overlay for Better Text Visibility */}
      <div className="absolute inset-0 bg-black/30" />

      {/* Content */}
      <div className="relative z-10 max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="space-y-6 animate-fade-in">

          {/* MAIN HEADING - Strong, Bold, Premium */}
          <h1 className="font-serif text-5xl md:text-7xl font-extrabold text-white drop-shadow-[0_4px_12px_rgba(0,0,0,0.9)]">
            Dr. Azeem Clinic
          </h1>

          {/* Subheading - More Visible */}
          <p className="text-lg md:text-xl text-white font-semibold drop-shadow-[0_2px_6px_rgba(0,0,0,0.7)] max-w-2xl mx-auto">
            Personalized Homeopathy & Holistic Medicine for Lasting Wellness
          </p>

          {/* Description */}
          <p className="text-base md:text-lg text-white/90 drop-shadow-[0_2px_4px_rgba(0,0,0,0.6)] font-light">
            Bespoke natural treatments crafted for busy, health-conscious individuals and families.
          </p>

          {/* Buttons */}
          <div className="pt-8 flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={scrollToContact}
              className="px-8 py-3 bg-primary text-primary-foreground rounded-full font-medium hover:bg-primary/90 transition-colors shadow-lg hover:shadow-xl"
            >
              Book a Consultation
            </button>

            <button
              onClick={scrollToMembership}
              className="px-8 py-3 border-2 border-primary text-primary rounded-full font-medium hover:bg-primary/10 transition-colors"
            >
              Explore Membership
            </button>
          </div>

          <p className="text-sm text-white/80 italic drop-shadow-[0_2px_4px_rgba(0,0,0,0.5)] font-light pt-4">
            Appointments are available by reservation only — designed for clients seeking dedicated, one-on-one care.
          </p>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-10 animate-bounce">
        <ChevronDown className="w-6 h-6 text-primary/60" />
      </div>
    </section>
  );
}

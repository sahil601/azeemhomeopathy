"use client"
import { ArrowRight } from "lucide-react"

export default function WorkWithMe() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id)
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
  }

  return (
    <section id="work-with-me" className="py-20 md:py-32 bg-background">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Image Column */}
          <div className="order-2 md:order-1">
            <div className="relative h-96 md:h-full min-h-96 rounded-lg overflow-hidden shadow-lg">
              <img
                src="/professional-consultation-homeopathy-practitioner.jpg"
                alt="Private consultation at Homio Clinic"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/20 to-transparent"></div>
            </div>
          </div>

          {/* Text Column */}
          <div className="order-1 md:order-2 space-y-6">
            <p className="text-primary font-light tracking-widest uppercase text-sm">Direct Access</p>
            <div>
              <h2 className="font-serif text-4xl md:text-5xl font-light text-foreground mb-3">Work With Me</h2>
              <p className="text-secondary-foreground font-light leading-relaxed text-lg">
                Personalized, one-on-one consultations designed for deep healing and clarity.
              </p>
            </div>

            <div className="space-y-4">
              <p className="text-muted-foreground font-light leading-relaxed">
                At DrAzeemshomoeopathy Clinic, healing begins with connection.
              </p>
              <p className="text-muted-foreground font-light leading-relaxed">
                My one-on-one consultations are created for clients who value time, discretion, and deeply personal
                care. Together, we explore your full health story — physical patterns, emotions, and lifestyle — to
                uncover the roots of imbalance and restore harmony naturally. This process is calm, intentional, and
                completely focused on you.
              </p>

              <div className="pt-2">
                <h3 className="font-serif font-semibold text-foreground mb-3">Ideal For:</h3>
                <ul className="space-y-2 text-muted-foreground font-light text-sm">
                  <li className="flex gap-3">
                    <span className="text-primary mt-1">•</span>
                    <span>Professionals seeking sustainable wellness solutions</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="text-primary mt-1">•</span>
                    <span>Individuals managing chronic stress, fatigue, or hormonal imbalance</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="text-primary mt-1">•</span>
                    <span>Clients who value privacy and consistency</span>
                  </li>
                </ul>
              </div>

              <p className="text-muted-foreground font-light leading-relaxed pt-2">
                Consultations are available in-person (by appointment) and virtually worldwide.
              </p>
              <p className="text-muted-foreground font-light leading-relaxed">
                Experience bespoke homeopathic care designed around your rhythm of life.
              </p>
            </div>

            <button
              onClick={() => scrollToSection("contact")}
              className="inline-flex items-center gap-2 px-8 py-3 bg-primary text-primary-foreground rounded-full font-medium hover:bg-primary/90 transition-all hover:gap-3"
            >
              Book a Private Consultation
              <ArrowRight size={18} />
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}

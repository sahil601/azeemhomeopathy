"use client"
import { ArrowRight } from "lucide-react"

export default function ChooseExperience() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id)
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
  }

  return (
    <section className="py-20 md:py-28 bg-gradient-to-b from-background to-secondary/20">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="font-serif text-4xl md:text-5xl font-light text-foreground mb-4">Choose Your Experience</h2>
          <p className="text-secondary-foreground font-light max-w-2xl mx-auto">
            Select the care path that fits your lifestyle — a private one-on-one journey or collaborative support with
            our team of trusted practitioners.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Work With Me Card */}
          <button
            onClick={() => scrollToSection("work-with-me")}
            className="group relative p-8 bg-background border border-border rounded-lg hover:border-primary hover:shadow-lg transition-all duration-300 text-left"
          >
            <div className="flex flex-col h-full">
              <h3 className="font-serif text-2xl font-semibold text-foreground mb-3">Work With Me</h3>
              <p className="text-muted-foreground font-light mb-6 flex-grow">
                Private, personalized one-on-one consultations focused entirely on your unique healing journey and
                wellness goals.
              </p>
              <div className="inline-flex items-center gap-2 text-primary font-medium group-hover:gap-3 transition-all">
                Get Started
                <ArrowRight size={18} />
              </div>
            </div>
          </button>

          {/* Work With My Team Card */}
          <button
            onClick={() => scrollToSection("work-with-team")}
            className="group relative p-8 bg-background border border-border rounded-lg hover:border-primary hover:shadow-lg transition-all duration-300 text-left"
          >
            <div className="flex flex-col h-full">
              <h3 className="font-serif text-2xl font-semibold text-foreground mb-3">Work With My Team</h3>
              <p className="text-muted-foreground font-light mb-6 flex-grow">
                Collaborative, integrated care combining homeopathy, nutrition, and wellness coaching for complete
                mind-body support.
              </p>
              <div className="inline-flex items-center gap-2 text-primary font-medium group-hover:gap-3 transition-all">
                Explore Team
                <ArrowRight size={18} />
              </div>
            </div>
          </button>
        </div>
      </div>
    </section>
  )
}

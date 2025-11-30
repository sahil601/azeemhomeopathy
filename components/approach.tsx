import { Heart, Lightbulb, Clock, Stethoscope } from "lucide-react"

const values = [
  {
    icon: Heart,
    title: "Individualized Care",
    description: "Every remedy and lifestyle plan is tailored to your unique health story.",
  },
  {
    icon: Stethoscope,
    title: "Whole-Person Assessment",
    description: "We address physical, emotional, and environmental factors together.",
  },
  {
    icon: Lightbulb,
    title: "Evidence-Focused",
    description: "Guided by classical homeopathy and modern research.",
  },
  {
    icon: Clock,
    title: "Long-Term Wellness",
    description: "We partner with you through follow-ups, prevention, and balance.",
  },
]

export default function Approach() {
  return (
    <section id="approach" className="py-20 md:py-32 bg-secondary/30">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <p className="text-primary font-light tracking-widest uppercase text-sm mb-4">Our Philosophy</p>
          <h2 className="font-serif text-4xl md:text-5xl font-light text-foreground">Our Approach</h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {values.map((value, index) => {
            const Icon = value.icon
            return (
              <div
                key={index}
                className="group p-8 bg-background rounded-lg shadow-sm hover:shadow-md transition-all duration-300 border border-border hover:border-primary/30 animate-fade-in"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="mb-6 inline-flex p-3 bg-primary/10 rounded-lg group-hover:bg-primary/20 transition-colors">
                  <Icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-serif text-xl font-semibold text-foreground mb-3">{value.title}</h3>
                <p className="text-muted-foreground font-light leading-relaxed">{value.description}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

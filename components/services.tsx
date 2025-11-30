export default function Services() {
  const services = [
    {
      title: "Comprehensive Consultation",
      price: "From ₹10,000",
      duration: "90 minutes",
      description: "A deep, individualized assessment covering physical and emotional history.",
      features: ["Full health history review", "Detailed symptom mapping", "Remedy recommendation", "Dietary guidance"],
    },
    {
      title: "Follow-Up Consultation",
      price: "From ₹7,000",
      duration: "30–45 minutes",
      description: "Focused review and remedy adjustment.",
      features: ["Progress evaluation", "Remedy update if needed", "Lifestyle recommendations", "Q&A session"],
    },
    {
      title: "Premium Annual Wellness Plan",
      price: "Contact for pricing",
      duration: "Yearly",
      description: "Four follow-ups + priority booking + lifestyle roadmap.",
      features: ["4 scheduled follow-ups", "Priority booking", "Lifestyle roadmap", "Bespoke guidance"],
    },
  ]

  return (
    <section id="services" className="py-20 md:py-32 bg-secondary/30">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <p className="text-primary font-light tracking-widest uppercase text-sm mb-4">Services & Pricing</p>
          <h2 className="font-serif text-4xl md:text-5xl font-light text-foreground">Our Services</h2>
          <p className="text-muted-foreground mt-4 font-light">
            All appointments are private and by prior booking only.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {services.map((service, i) => (
            <div
              key={i}
              className="bg-background rounded-lg p-8 border border-border/50 shadow-sm hover:shadow-md transition-shadow animate-fade-in"
              style={{ animation: `fadeIn 0.8s ease-out ${i * 0.15}s forwards` }}
            >
              <h3 className="font-serif text-2xl font-semibold mb-2 text-foreground">{service.title}</h3>
              <p className="text-accent font-serif text-lg mb-2">{service.price}</p>
              <p className="text-sm text-muted-foreground mb-4">{service.duration}</p>
              <p className="text-muted-foreground mb-6 font-light">{service.description}</p>

              <div className="space-y-2 mb-6">
                {service.features.map((feature, j) => (
                  <div key={j} className="flex items-start gap-2">
                    <span className="text-primary mt-1">✓</span>
                    <span className="text-sm text-muted-foreground font-light">{feature}</span>
                  </div>
                ))}
              </div>

              <button className="w-full py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors font-medium">
                Learn More
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

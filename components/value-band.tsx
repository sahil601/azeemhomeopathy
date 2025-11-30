export default function ValueBand() {
  const values = [
    { icon: "🎯", title: "Personalized Treatment Plans", description: "" },
    { icon: "🔬", title: "Evidence-Informed Remedies", description: "" },
    { icon: "🕊️", title: "Discreet, Appointment-Only Clinic", description: "" },
  ]

  return (
    <section className="py-12 md:py-16 bg-secondary/30">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {values.map((value, i) => (
            <div
              key={i}
              className="text-center p-6 rounded-lg bg-background/50 backdrop-blur-sm border border-border/50 animate-fade-in"
              style={{ animation: `fadeIn 0.8s ease-out ${0.2 + i * 0.15}s forwards` }}
            >
              <div className="text-4xl mb-3">{value.icon}</div>
              <h3 className="font-serif text-lg font-semibold mb-2 text-foreground">{value.title}</h3>
              {value.description && <p className="text-muted-foreground text-sm font-light">{value.description}</p>}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

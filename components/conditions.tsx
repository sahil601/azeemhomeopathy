const conditions = [
  { title: "Chronic & Autoimmune Disorders", description: "Natural relief for chronic and autoimmune conditions including rheumatoid arthritis, psoriasis, eczema, hypothyroidism, Hashimoto’s, ulcerative colitis, and IBS." },
  { title: "Oncology & Deep Pathologies", description: "Gentle supportive care for oncology and deep pathologies including cancer support, fibroadenomas, ovarian cysts, PCOD, hormonal imbalances, and liver–kidney disorders." },
  { title: "Mind–Body & Emotional Healing", description: "Holistic support for mind–body healing including anxiety, depression, sleep issues, burnout, psychosomatic symptoms, and emotional trauma." },
  { title: "Women’s Health & Fertility", description: "Natural support for women’s health and fertility including irregular cycles, painful menses, functional infertility, and perimenopausal–menopausal balance." },
  { title: "Lifestyle & Metabolic Disorders", description: "Holistic support for lifestyle and metabolic disorders including obesity, diabetes, insulin resistance, and gut–brain axis imbalance." },
  { title: "Allergy & Skin Disorders", description: "We treat a wide range of allergies and skin disorders—itching, eczema, urticaria, acne, and chronic rashes—by addressing internal imbalances and supporting deep, long-term skin healing." },
]

export default function Conditions() {
  return (
    <section id="conditions" className="py-20 md:py-32 bg-background">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <p className="text-primary font-light tracking-widest uppercase text-sm mb-4">What We Treat</p>
          <h2 className="font-serif text-4xl md:text-5xl font-light text-foreground">Conditions We Treat</h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {conditions.map((condition, index) => (
            <div
              key={index}
              className="p-6 bg-secondary/50 rounded-lg hover:bg-secondary transition-colors border border-border hover:border-primary/30 group cursor-pointer animate-fade-in"
              style={{ animationDelay: `${index * 50}ms` }}
            >
              <h3 className="font-serif font-semibold text-foreground mb-2 group-hover:text-primary transition-colors">
                {condition.title}
              </h3>
              <p className="text-sm text-muted-foreground font-light">{condition.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

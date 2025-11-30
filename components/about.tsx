export default function About() {
  return (
    <section id="about" className="py-20 md:py-32 bg-background">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Image */}
          <div className="animate-slide-in-left">
            <img
              src="/professional-homeopathic-doctor-clinic-portrait.jpg"
              alt="Dr. Azeem, Homeopathy Practitioner"
              className="w-full h-auto rounded-lg shadow-xl object-cover aspect-square"
            />
          </div>

          {/* Content */}
          <div className="space-y-6 animate-slide-in-right">
            <div>
              <p className="text-primary font-light tracking-widest uppercase text-sm mb-4">About DrAzeemshomoeopathy Clinic</p>
              <h2 className="font-serif text-4xl md:text-5xl font-light text-foreground mb-6">
                Personalized Care for Lasting Wellness
              </h2>
            </div>

            <p className="text-lg text-muted-foreground font-light leading-relaxed">I am a holistic healer and homeopathic doctor (BHMS, MCAH) with over six years of experience in guiding individuals toward deep, lasting wellness. Having worked with some of India’s finest doctors, I’ve helped clients recover from complex conditions — including cancer and other advanced pathologies — through a truly integrative approach.
My focus lies in healing through awareness — understanding the emotional conflicts behind illness and restoring balance between mind and body. Combining classical homeopathy, German New Medicine insights, and personalized guidance, I help clients transform their health patterns from within.
Each session is designed not only to treat disease but to elevate consciousness, energy, and resilience — empowering you to live with clarity, vitality, and inner peace.
            </p>

            <p className="text-lg text-muted-foreground font-light leading-relaxed">
              Our private clinic offers an elevated, calm experience where every consultation feels personal and
              confidential — a space designed for reflection, healing, and clarity.
            </p>

            <div className="pt-4 border-l-4 border-primary pl-6">
              <p className="text-accent font-serif text-lg italic">
                "True healing begins when treatment respects your individuality."
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

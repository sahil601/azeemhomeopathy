"use client"
import { Users, Calendar } from "lucide-react"

interface Appointment {
  title: string
  duration: string
  price: string | "Free"
  cta: string
  calUrl?: string
}

interface TeamMember {
  name: string
  title: string
  bio: string
  image: string
  appointments: Appointment[]
}

const teamMembers: TeamMember[] = [
  {
    name: "Dr. Azeem Uddin",
    title: "Founder & Lead Homeopath",
    bio: "Specialist in chronic stress, women's hormonal balance, and lifestyle-driven wellness. Over 15 years of experience in personalized homeopathic care for professionals and families.",
    image: "/professional-homeopathic-doctor-clinic-portrait.jpg",
    appointments: [
      {
        title: "Intro Call with Dr. Azeem",
        duration: "10 min",
        price: "Free",
        cta: "BOOK NOW",
        calUrl: "https://cal.com/dr.-azeem-uddin/into-call-with-dr-azeem", 
      },
      {
        title: "Homeopathic Intake Consultation",
        duration: "90 min",
        price: "₹3,000",
        cta: "BOOK NOW",
        calUrl: "https://cal.com/dr.-azeem-uddin/90-minute-case-receiving", 
      },
      {
        title: "Follow-Up Appointment",
        duration: "45 min",
        price: "₹1,800",
        cta: "BOOK NOW",
        calUrl: "https://cal.com/dr.-azeem-uddin/40-min-follow-up", 
      },
    ],
  },
  {
    name: "Dr. Shabina Siddique",
    title: "Senior Homeopath",
    bio: "Focuses on digestive health, immunity, and sleep restoration. Her evidence-based, compassionate approach helps clients achieve lasting clarity and balance.",
    image: "/homeopathy-doctor-professional-portrait.jpg",
    appointments: [
      {
        title: "Intro Call with Dr. Shabina",
        duration: "10 min",
        price: "Free",
        cta: "BOOK NOW",
        calUrl: "https://cal.com/dr.-azeem-uddin/into-call-with-dr-azeem",
      },
      {
        title: "Homeopathic Intake Consultation",
        duration: "90 min",
        price: "₹2,500",
        cta: "BOOK NOW",
        calUrl: "https://cal.com/dr.-azeem-uddin/90-minute-case-receiving",
      },
      {
        title: "Follow-Up Appointment",
        duration: "45 min",
        price: "₹1,500",
        cta: "BOOK NOW",
        calUrl: "https://cal.com/dr.-azeem-uddin/40-min-follow-up",
      },
    ],
  },
  {
    name: "DR.Raza uddin",
    title: "Integrative Wellness Coach",
    bio: "Blends homeopathy-supportive nutrition with emotional wellbeing and stress management tools. Guides clients through healthy routines that complement their treatment and nurture mind-body balance.",
    image: "/wellness-consultant-professional-portrait.jpg",
    appointments: [
      {
        title: "Discovery Call with Raza",
        duration: "15 min",
        price: "Free",
        cta: "BOOK NOW",
        calUrl: "https://cal.com/your-raza-username/discovery-call", 
      },
      {
        title: "Nutrition & Lifestyle Consultation",
        duration: "60 min",
        price: "₹1,800",
        cta: "BOOK NOW",
        calUrl: "https://cal.com/your-raza-username/nutrition-consultation", 
      },
      {
        title: "Follow-Up Session",
        duration: "30 min",
        price: "₹1,200",
        cta: "BOOK NOW",
        calUrl: "https://cal.com/your-raza-username/follow-up", 
      },
    ],
  },
]

export default function WorkWithMyTeam() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id)
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
  }

  return (
    <section id="work-with-team" className="py-20 md:py-32 bg-secondary/30">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <p className="text-primary font-light tracking-widest uppercase text-sm mb-4">Collaborative Care</p>
          <h2 className="font-serif text-4xl md:text-5xl font-light text-foreground mb-6">Work With My Team</h2>
          <p className="text-secondary-foreground font-light max-w-3xl mx-auto leading-relaxed">
            Collaborative, whole-person care from trusted homeopaths and wellness practitioners. True wellness is a
            shared journey. Our practitioners combine their expertise in homeopathy, nutrition, and lifestyle medicine
            to deliver complete, continuous care.
          </p>
        </div>

        <div className="space-y-8">
          {teamMembers.map((member, index) => (
            <div
              key={index}
              className="group bg-background rounded-lg overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 border border-border hover:border-primary/30 animate-fade-in"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="md:grid md:grid-cols-3 gap-0">
                {/* Image - spans 1 column */}
                <div className="relative h-64 md:h-80 overflow-hidden bg-secondary/30 md:col-span-1">
                  <img
                    src={member.image || "/placeholder.svg"}
                    alt={member.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>

                {/* Content - spans 2 columns */}
                <div className="md:col-span-2 p-6 md:p-8 flex flex-col justify-center">
                  <div className="mb-6">
                    <h3 className="font-serif text-2xl md:text-3xl font-semibold text-foreground mb-1">
                      {member.name}
                    </h3>
                    <p className="text-primary font-light text-sm mb-4">{member.title}</p>
                    <p className="text-muted-foreground font-light text-base leading-relaxed mb-6">{member.bio}</p>
                  </div>

                  <div className="space-y-3">
                    <p className="text-sm font-medium text-foreground uppercase tracking-wide">
                      Available Appointments:
                    </p>
                    <div className="grid sm:grid-cols-3 gap-3">
                      {member.appointments.map((apt, aptIndex) => (
                        <div key={aptIndex} className="bg-secondary/40 rounded-lg p-4 border border-border/50">
                          <p className="text-sm font-medium text-foreground mb-2">{apt.title}</p>
                          <div className="flex items-center gap-2 text-xs text-muted-foreground mb-3">
                            <Calendar size={14} />
                            <span>{apt.duration}</span>
                          </div>
                          <div className="flex items-center justify-between">
                            <span className="font-medium text-primary">{apt.price}</span>

                            {/* If calUrl exists, render link; otherwise render disabled span */}
                            {apt.calUrl ? (
                              <a
                                href={apt.calUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-xs font-semibold text-primary hover:text-primary/80 transition-colors"
                                style={{ display: "inline-block" }}
                                aria-label={`Book ${apt.title}`}
                              >
                                {apt.cta} →
                              </a>
                            ) : (
                              <span className="text-xs font-semibold text-muted-foreground" aria-hidden>
                                {apt.cta} →
                              </span>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-16">
          <button
            onClick={() => scrollToSection("contact")}
            className="inline-flex items-center gap-2 px-8 py-3 bg-primary text-primary-foreground rounded-full font-medium hover:bg-primary/90 transition-all hover:gap-3"
          >
            <Users size={18} />
            Contact the Team
          </button>
        </div>
      </div>
    </section>
  )
}

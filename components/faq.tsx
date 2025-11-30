"use client"

import { useState } from "react"

export default function FAQ() {
  const [expandedId, setExpandedId] = useState<number | null>(0)

  const faqs = [
    {
      id: 0,
      question: "What happens during my first consultation?",
      answer:
        "You'll spend up to 90 minutes discussing your health history, lifestyle, and goals. From this, a personalized remedy plan is designed for you.",
    },
    {
      id: 1,
      question: "Are homeopathic remedies safe?",
      answer:
        "Yes. Remedies are highly diluted and gentle, making them suitable for most clients, including children and seniors.",
    },
    {
      id: 2,
      question: "Do you offer virtual consultations?",
      answer: "Yes — online appointments are available for established and new patients.",
    },
    {
      id: 3,
      question: "How soon can I expect results?",
      answer: "Every person responds differently. Many notice positive changes within a few weeks.",
    },
    {
      id: 4,
      question: "Can I join the drazeemshomoeopathy Collective if I'm not a patient?",
      answer:
        "Absolutely. The membership's educational videos and guides are open to everyone seeking natural wellness support.",
    },
    {
      id: 5,
      question: "Can I use homeopathy alongside conventional medicine?",
      answer:
        "Absolutely. Homeopathy complements conventional medical care beautifully. We encourage clients to continue their prescribed medications and coordinate with their primary care provider.",
    },
    {
      id: 6,
      question: "How do I book an appointment?",
      answer:
        "Appointments are available by prior booking only. You can book through our contact form or by calling us directly.",
    },
  ]

  return (
    <section id="faq" className="py-20 md:py-32 bg-background">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <p className="text-primary font-light tracking-widest uppercase text-sm mb-4">Questions</p>
          <h2 className="font-serif text-4xl md:text-5xl font-light text-foreground">Frequently Asked Questions</h2>
        </div>

        <div className="space-y-3">
          {faqs.map((faq) => (
            <div key={faq.id} className="border border-border/50 rounded-lg overflow-hidden">
              <button
                onClick={() => setExpandedId(expandedId === faq.id ? null : faq.id)}
                className="w-full px-6 py-4 text-left font-medium text-foreground bg-background hover:bg-secondary/30 transition-colors flex items-center justify-between"
              >
                <span className="font-serif text-lg">{faq.question}</span>
                <span className="text-primary text-xl flex-shrink-0 ml-4">{expandedId === faq.id ? "−" : "+"}</span>
              </button>
              {expandedId === faq.id && (
                <div className="px-6 py-4 bg-secondary/20 text-muted-foreground border-t border-border/50 leading-relaxed font-light">
                  {faq.answer}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

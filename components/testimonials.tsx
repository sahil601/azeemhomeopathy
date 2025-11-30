"use client"

import { useState, useEffect } from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"

const testimonials = [
  {
    quote: "After years of discomfort, I finally sleep through the night. Professional, kind, and truly effective.",
    author: "A.S.",
    location: "London",
  },
  {
    quote: "A thoughtful, evidence-based approach with real results — my allergies are manageable for the first time.",
    author: "M.P.",
    location: "New York",
  },
  {
    quote: "DrAzeemshomoeopathy Clinic feels like a sanctuary. I felt heard, understood, and guided throughout my healing.",
    author: "K.R.",
    location: "Dubai",
  },
]

export default function Testimonials() {
  const [current, setCurrent] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % testimonials.length)
    }, 6000)
    return () => clearInterval(timer)
  }, [])

  const next = () => setCurrent((prev) => (prev + 1) % testimonials.length)
  const prev = () => setCurrent((prev) => (prev - 1 + testimonials.length) % testimonials.length)

  return (
    <section id="testimonials" className="py-20 md:py-32 bg-secondary/30">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <p className="text-primary font-light tracking-widest uppercase text-sm mb-4">Client Stories</p>
          <h2 className="font-serif text-4xl md:text-5xl font-light text-foreground">Testimonials</h2>
        </div>

        {/* Carousel */}
        <div className="relative">
          <div className="overflow-hidden">
            <div
              className="transition-all duration-500 ease-out"
              style={{ transform: `translateX(-${current * 100}%)` }}
            >
              <div className="flex">
                {testimonials.map((testimonial, index) => (
                  <div key={index} className="w-full flex-shrink-0 px-4 py-12">
                    <div className="text-center space-y-6">
                      <p className="font-serif text-2xl md:text-3xl text-foreground italic font-light leading-relaxed">
                        "{testimonial.quote}"
                      </p>
                      <div>
                        <p className="font-medium text-foreground">
                          — {testimonial.author}, {testimonial.location}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Controls */}
          <div className="flex items-center justify-center gap-4 mt-8">
            <button
              onClick={prev}
              className="p-2 rounded-full border border-border hover:border-primary hover:bg-primary/10 transition-colors"
              aria-label="Previous testimonial"
            >
              <ChevronLeft className="w-5 h-5 text-foreground" />
            </button>

            <div className="flex gap-2">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrent(index)}
                  className={`w-2 h-2 rounded-full transition-colors ${index === current ? "bg-primary" : "bg-border"}`}
                  aria-label={`Go to testimonial ${index + 1}`}
                />
              ))}
            </div>

            <button
              onClick={next}
              className="p-2 rounded-full border border-border hover:border-primary hover:bg-primary/10 transition-colors"
              aria-label="Next testimonial"
            >
              <ChevronRight className="w-5 h-5 text-foreground" />
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}

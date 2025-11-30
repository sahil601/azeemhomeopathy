"use client"

import type React from "react"

import { useState } from "react"

export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    preferredDates: "",
    message: "",
  })
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log("Form submitted:", formData)
    setSubmitted(true)
    setTimeout(() => {
      setSubmitted(false)
      setFormData({ name: "", email: "", phone: "", preferredDates: "", message: "" })
    }, 3000)
  }

  return (
    <section id="contact" className="py-20 md:py-32 bg-secondary/30">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <p className="text-primary font-light tracking-widest uppercase text-sm mb-4">Get Started</p>
          <h2 className="font-serif text-4xl md:text-5xl font-light text-foreground">Book a Consultation</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto mt-4 font-light">
            Ready to begin your journey to natural balance? Appointments are available by reservation only.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {/* Contact Info */}
          <div className="space-y-8">
            <div>
              <h3 className="font-serif text-xl font-semibold mb-4 text-foreground">Get in Touch</h3>
              <div className="space-y-4">
                <div className="flex items-start gap-4">
                  <span className="text-primary text-2xl mt-1">📞</span>
                  <div>
                    <p className="font-medium text-foreground">Phone</p>
                    <a href="tel:+91 6303619982" className="text-primary hover:underline font-light">
                      +91 6303619982
                    </a>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <span className="text-primary text-2xl mt-1">📧</span>
                  <div>
                    <p className="font-medium text-foreground">Email</p>
                    <a href="mailto:hello@drazeemshomoeopathy.com" className="text-primary hover:underline font-light">
                      hello@drazeemshomoeopathy.com
                    </a>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <span className="text-primary text-2xl mt-1">📍</span>
                  <div>
                    <p className="font-medium text-foreground">Location</p>
                    <p className="text-muted-foreground font-light">123 Wellness Lane · City, State 12345</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-background rounded-lg p-6 border border-border/50">
              <h4 className="font-serif font-semibold mb-2 text-foreground">Hours</h4>
              <p className="text-sm text-muted-foreground font-light">Monday – Friday · 9 AM – 5 PM</p>
            </div>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="bg-background rounded-lg p-8 border border-border/50 shadow-md">
            {submitted && (
              <div className="mb-6 p-4 bg-primary/10 border border-primary/30 rounded-lg text-primary text-sm font-light">
                Thank you! We'll be in touch within 24 hours.
              </div>
            )}

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">Name *</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-2 bg-secondary/30 border border-border rounded-lg text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground mb-2">Email *</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-2 bg-secondary/30 border border-border rounded-lg text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground mb-2">Phone (optional)</label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  className="w-full px-4 py-2 bg-secondary/30 border border-border rounded-lg text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground mb-2">Preferred Date (optional)</label>
                <input
                  type="text"
                  name="preferredDates"
                  value={formData.preferredDates}
                  onChange={handleChange}
                  placeholder="e.g., Mon-Fri mornings"
                  className="w-full px-4 py-2 bg-secondary/30 border border-border rounded-lg text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground mb-2">Message</label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows={4}
                  placeholder="Tell us about your health concerns..."
                  className="w-full px-4 py-2 bg-secondary/30 border border-border rounded-lg text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors font-semibold"
              >
                Request Appointment
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  )
}

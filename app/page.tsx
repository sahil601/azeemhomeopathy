"use client"

import { useState, useEffect } from "react"
import Header from "@/components/header"
import Hero from "@/components/hero"
import ValueBand from "@/components/value-band"
import About from "@/components/about"
import ChooseExperience from "@/components/choose-experience"
import WorkWithMe from "@/components/work-with-me"
import WorkWithMyTeam from "@/components/work-with-my-team"
import Approach from "@/components/approach"
import Conditions from "@/components/conditions"
import Services from "@/components/services"
import Testimonials from "@/components/testimonials"
import Membership from "@/components/membership"
import VlogResources from "@/components/vlog-resources"
import Blog from "@/components/blog"
import FAQ from "@/components/faq"
import ContactSection from "@/components/contact-section"
import Footer from "@/components/footer"

export default function Home() {
  const [activeSection, setActiveSection] = useState("home")

  useEffect(() => {
    const handleScroll = () => {
      const sections = [
        "home",
        "about",
        "work-with-me",
        "work-with-team",
        "approach",
        "conditions",
        "services",
        "testimonials",
        "membership",
        "vlog",
        "blog",
        "faq",
        "contact",
      ]

      const current = sections.find((section) => {
        const element = document.getElementById(section)
        if (element) {
          const rect = element.getBoundingClientRect()
          return rect.top <= 100 && rect.bottom >= 100
        }
        return false
      })

      if (current) setActiveSection(current)
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <main className="min-h-screen bg-background">
      <Header activeSection={activeSection} />
      <Hero id="home" />
      <ValueBand />
      <About id="about" />
      <ChooseExperience />

      {/* WORK WITH ME */}
      <WorkWithMe />

      {/* WORK WITH TEAM */}
      <WorkWithMyTeam />

      <Approach id="approach" />
      <Conditions id="conditions" />
      <Services id="services" />
      <Testimonials id="testimonials" />
      <Membership id="membership" />
      <VlogResources id="vlog" />
      <Blog id="blog" />
      <FAQ id="faq" />
      <ContactSection id="contact" />

      {/* ⭐ REMOVED: meet our team extra hard-coded section */}
      {/* ⭐ REMOVED: duplicate work-with-me block */}
      {/* ⭐ REMOVED: unclosed tags */}

      <Footer />
    </main>
  )
}

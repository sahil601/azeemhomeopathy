"use client"

import { useState } from "react"

export default function Membership() {
  const [expandedFaq, setExpandedFaq] = useState<number | null>(null)

  const membershipFeatures = [
    "Monthly downloadable guides & checklists",
    "Exclusive video library & Q&A sessions with Dr. Azeem",
    "Searchable resource hub for remedies, conditions, and nutrition",
    "Complimentary 30-minute welcome call",
    "Priority booking and member-only discounts",
    "Access to a private wellness community",
  ]

  const faqItems = [
    {
      question: "What is the DrAzeemshomoeopathy Collective?",
      answer:
        "The DrAzeemshomoeopathy Collective is our membership program offering continuous education, tools, and support for ongoing wellness. Health transformation doesn't end after one consultation — we're here to support you at every stage.",
    },
    {
      question: "Can I join if I'm not a patient?",
      answer:
        "The DrAzeemshomoeopathy Collective's educational videos and guides are open to everyone seeking natural wellness support, whether or not you're a current patient.",
    },
    {
      question: "What's included in the video library?",
      answer:
        "Our exclusive library features wellness education, remedy guides, lifestyle optimization strategies, and Q&A sessions with Dr. Azeem.",
    },
    {
      question: "Do members get consultation discounts?",
      answer:
        "Yes! Members receive priority booking and exclusive member-only discounts on consultations and services.",
    },
    {
      question: "Is there a money-back guarantee?",
      answer:
        "Yes — 30-day money-back guarantee. If you're not satisfied with the membership, you can cancel anytime.",
    },
  ]

  // 🔥 Entire section removed — now the component renders nothing.
  return (
    <></>
  )
}

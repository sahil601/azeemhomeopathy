"use client"

import { useState } from "react"

export default function VlogResources() {
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedTag, setSelectedTag] = useState<string | null>(null)

  const videos = [
    {
      id: 1,
      title: "Understanding Your Constitutional Type",
      description: "Learn how homeopathic constitutional types guide remedy selection",
      thumbnail: "/placeholder.svg?key=doja2",
      tags: ["Education", "Constitutional Types"],
      duration: "12:34",
      featured: true,
    },
    {
      id: 2,
      title: "Natural Stress Relief Remedies",
      description: "Explore gentle homeopathic remedies for anxiety and stress",
      thumbnail: "/placeholder.svg?key=89nx5",
      tags: ["Remedies", "Mental Health"],
      duration: "8:45",
      featured: false,
    },
    {
      id: 3,
      title: "Seasonal Wellness Protocols",
      description: "Align your health with seasonal transitions using natural medicine",
      thumbnail: "/placeholder.svg?key=daxim",
      tags: ["Wellness", "Seasonal"],
      duration: "15:12",
      featured: false,
    },
    {
      id: 4,
      title: "Chronic Pain Management",
      description: "How homeopathy addresses chronic pain from a holistic perspective",
      thumbnail: "/placeholder.svg?key=vjg1n",
      tags: ["Remedies", "Chronic Pain"],
      duration: "13:28",
      featured: false,
    },
    {
      id: 5,
      title: "Women's Hormonal Health",
      description: "Natural support for hormonal balance and reproductive wellness",
      thumbnail: "/placeholder.svg?key=taxag",
      tags: ["Women's Health", "Remedies"],
      duration: "17:03",
      featured: false,
    },
    {
      id: 6,
      title: "Sleep Optimization Strategies",
      description: "Remedies and lifestyle practices for restorative sleep",
      thumbnail: "/placeholder.svg?key=odhud",
      tags: ["Sleep", "Wellness"],
      duration: "10:51",
      featured: false,
    },
  ]

  const allTags = [
    "Education",
    "Constitutional Types",
    "Remedies",
    "Mental Health",
    "Wellness",
    "Seasonal",
    "Chronic Pain",
    "Women's Health",
    "Sleep",
  ]

  const filteredVideos = videos.filter((video) => {
    const matchesSearch = video.title.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesTag = !selectedTag || video.tags.includes(selectedTag)
    return matchesSearch && matchesTag
  })

  return (
    <section className="py-20 md:py-32 bg-secondary/30">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <p className="text-primary font-light tracking-widest uppercase text-sm mb-4">Video Library</p>
          <h2 className="font-serif text-4xl md:text-5xl font-light text-foreground">Vlog & Resources</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto mt-4 font-light">
            Access our library of educational videos and wellness guides. Members enjoy unlimited access.
          </p>
        </div>

        {/* Featured Video */}
        <div className="mb-12 rounded-lg overflow-hidden shadow-lg border border-border/50">
          <div className="relative bg-black aspect-video flex items-center justify-center">
            <img
              src={videos.find((v) => v.featured)?.thumbnail || "/placeholder.svg"}
              alt="Featured video"
              className="w-full h-full object-cover opacity-50"
            />
            <button className="absolute flex items-center justify-center w-20 h-20 rounded-full bg-primary hover:bg-primary/90 transition-colors">
              <svg className="w-8 h-8 text-primary-foreground ml-1" fill="currentColor" viewBox="0 0 24 24">
                <path d="M5 3v18l15-9z" />
              </svg>
            </button>
          </div>
          <div className="p-6 bg-background">
            <h3 className="font-serif text-2xl font-semibold mb-2 text-foreground">
              {videos.find((v) => v.featured)?.title}
            </h3>
            <p className="text-muted-foreground mb-4 font-light">{videos.find((v) => v.featured)?.description}</p>
          </div>
        </div>

        {/* Search & Filter */}
        <div className="mb-8 space-y-4">
          <input
            type="text"
            placeholder="Search videos..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full px-4 py-3 bg-background border border-border/50 rounded-lg text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary"
          />

          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => setSelectedTag(null)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                selectedTag === null
                  ? "bg-primary text-primary-foreground"
                  : "bg-background border border-border/50 text-muted-foreground hover:border-primary"
              }`}
            >
              All Topics
            </button>
            {allTags.map((tag) => (
              <button
                key={tag}
                onClick={() => setSelectedTag(tag)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                  selectedTag === tag
                    ? "bg-primary text-primary-foreground"
                    : "bg-background border border-border/50 text-muted-foreground hover:border-primary"
                }`}
              >
                {tag}
              </button>
            ))}
          </div>
        </div>

        {/* Video Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {filteredVideos.map((video) => (
            <div
              key={video.id}
              className="bg-background rounded-lg overflow-hidden border border-border/50 shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="relative bg-black aspect-video flex items-center justify-center">
                <img
                  src={video.thumbnail || "/placeholder.svg"}
                  alt={video.title}
                  className="w-full h-full object-cover opacity-70"
                />
                <button className="absolute flex items-center justify-center w-14 h-14 rounded-full bg-primary/80 hover:bg-primary transition-colors">
                  <svg className="w-6 h-6 text-primary-foreground ml-1" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M5 3v18l15-9z" />
                  </svg>
                </button>
                <span className="absolute bottom-2 right-2 px-2 py-1 bg-black/60 text-white text-xs rounded">
                  {video.duration}
                </span>
              </div>
              <div className="p-4">
                <h3 className="font-serif font-semibold text-foreground mb-2 line-clamp-2">{video.title}</h3>
                <p className="text-sm text-muted-foreground mb-3 line-clamp-2 font-light">{video.description}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Resources */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 bg-background rounded-lg p-8 border border-border/50">
          <div>
            <h3 className="font-serif text-2xl font-semibold mb-4 text-foreground">Download Free Guides</h3>
            <ul className="space-y-3">
              <li className="flex items-center gap-3">
                <span className="text-primary">📄</span>
                <a href="#" className="text-primary hover:underline text-sm font-light">
                  Beginner's Guide to Constitutional Types
                </a>
              </li>
              <li className="flex items-center gap-3">
                <span className="text-primary">📄</span>
                <a href="#" className="text-primary hover:underline text-sm font-light">
                  Seasonal Wellness Checklist
                </a>
              </li>
              <li className="flex items-center gap-3">
                <span className="text-primary">📄</span>
                <a href="#" className="text-primary hover:underline text-sm font-light">
                  Natural Sleep Optimization Toolkit
                </a>
              </li>
            </ul>
          </div>

          <div className="bg-secondary/30 rounded-lg p-6 border border-border/50">
            <h3 className="font-serif text-lg font-semibold mb-3 text-foreground">Join the Newsletter</h3>
            <p className="text-sm text-muted-foreground mb-4 font-light">
              Sign up for exclusive wellness tips and early access to new content.
            </p>
            <input
              type="email"
              placeholder="your@email.com"
              className="w-full px-3 py-2 bg-background border border-border rounded-lg text-sm mb-2 placeholder:text-muted-foreground focus:outline-none focus:border-primary"
            />
            <button className="w-full py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors font-medium text-sm">
              Subscribe
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}

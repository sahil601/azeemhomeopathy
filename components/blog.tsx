export default function Blog() {
  const articles = [
    {
      id: 1,
      title: "The Art of Listening: How Deep Case-Taking Transforms Outcomes",
      excerpt:
        "In classical homeopathy, the initial consultation is not just about symptoms—it's about understanding the whole person.",
      image: "/placeholder.svg?key=tg86u",
      date: "November 10, 2024",
      readTime: "7 min read",
    },
    {
      id: 2,
      title: "Beyond the Symptoms: Understanding Constitutional Types",
      excerpt:
        "Every person has a unique constitutional type that influences their health patterns and remedy response.",
      image: "/placeholder.svg?key=1yx1j",
      date: "November 3, 2024",
      readTime: "9 min read",
    },
    {
      id: 3,
      title: "Bridging Modern Science and Ancient Wisdom",
      excerpt:
        "How does homeopathy fit into contemporary wellness culture? Explore the evidence base and why more people turn to homeopathy.",
      image: "/placeholder.svg?key=gwl71",
      date: "October 27, 2024",
      readTime: "10 min read",
    },
  ]

  return (
    <section className="py-20 md:py-32 bg-secondary/30">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <p className="text-primary font-light tracking-widest uppercase text-sm mb-4">Wellness Insights</p>
          <h2 className="font-serif text-4xl md:text-5xl font-light text-foreground">Featured Articles</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {articles.map((article) => (
            <article
              key={article.id}
              className="bg-background rounded-lg overflow-hidden border border-border/50 shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="aspect-video overflow-hidden bg-muted">
                <img
                  src={article.image || "/placeholder.svg"}
                  alt={article.title}
                  className="w-full h-full object-cover hover:scale-105 transition-transform"
                />
              </div>
              <div className="p-6">
                <p className="text-xs text-muted-foreground mb-2 font-light">
                  {article.date} • {article.readTime}
                </p>
                <h3 className="font-serif text-lg font-semibold mb-3 text-foreground leading-snug">{article.title}</h3>
                <p className="text-muted-foreground text-sm mb-4 line-clamp-3 font-light">{article.excerpt}</p>
                <button className="text-primary hover:text-primary/80 transition-colors text-sm font-medium">
                  Read More →
                </button>
              </div>
            </article>
          ))}
        </div>

        <div className="text-center mt-12">
          <button className="px-6 py-2 border-2 border-primary text-primary rounded-lg hover:bg-primary/10 transition-colors font-medium">
            View All Articles
          </button>
        </div>
      </div>
    </section>
  )
}

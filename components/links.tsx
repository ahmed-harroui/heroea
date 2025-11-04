export default function Links() {
  const links = [
    { title: "Email Validation Guide", url: "#" },
    { title: "Security Best Practices", url: "#" },
    { title: "API Documentation", url: "#" },
    { title: "Support Center", url: "#" },
  ]

  return (
    <section id="links" className="px-4 py-16 md:py-24 md:px-8 bg-card/50">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold mb-12">Resources & Links</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {links.map((link, index) => (
            <a
              key={index}
              href={link.url}
              className="group bg-background border border-border rounded-lg p-6 hover:border-primary hover:bg-primary/5 transition"
            >
              <h3 className="font-semibold mb-2 group-hover:text-primary transition">{link.title}</h3>
              <p className="text-sm text-muted-foreground">Learn more →</p>
            </a>
          ))}
        </div>

        <div className="mt-12 p-6 bg-background border border-border rounded-lg">
          <p className="text-sm text-muted-foreground">
            Ready to add your own links? Replace the links array in the Links component with your resources.
          </p>
        </div>
      </div>
    </section>
  )
}

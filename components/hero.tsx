export default function Hero() {
  return (
    <section className="px-4 py-16 md:py-32 md:px-8">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-4xl md:text-6xl font-bold mb-6 text-pretty">Email Access Testing & Validation</h2>
        <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-2xl mx-auto text-pretty">
          Professional tools for email format verification and access testing. Validate, test, and analyze email
          addresses with precision and security in mind.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button className="px-8 py-3 bg-primary text-primary-foreground rounded-lg font-semibold hover:opacity-90 transition">
            Get Started
          </button>
          <button className="px-8 py-3 bg-card border border-border text-foreground rounded-lg font-semibold hover:border-primary hover:text-primary transition">
            Learn More
          </button>
        </div>
      </div>
    </section>
  )
}

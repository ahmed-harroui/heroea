import AnimatedParticles from "./animated-particles"

export default function EmailExamples() {
  const emailExamples = [
    "xyz@hmail.com",
    "test.user@hmail.com",
    "admin@hmail.com",
    "info@hmail.com",
    "support@hmail.com",
    "contact@hmail.com",
  ]

  return (
    <section id="examples" className="relative px-4 py-16 md:py-24 md:px-8 bg-card/50 overflow-hidden">
      <AnimatedParticles />

      <div className="max-w-6xl mx-auto relative z-10">
        <h2 className="text-3xl md:text-4xl font-bold mb-4">Email Examples</h2>
        <p className="text-muted-foreground mb-12 max-w-2xl">
          These email addresses demonstrate various formats and domains used for validation testing and access
          verification.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {emailExamples.map((email, index) => (
            <div
              key={index}
              className="bg-background border border-border rounded-lg p-4 hover:border-primary transition"
            >
              <div className="font-mono text-sm md:text-base break-all">
                <span className="text-primary">{email}</span>
              </div>
              <p className="text-xs text-muted-foreground mt-3">Format validated ✓</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

import Header from "@/components/header"
import Hero from "@/components/hero"
import EmailExamples from "@/components/email-examples"
import Instructions from "@/components/instructions"
import Links from "@/components/links"
import Footer from "@/components/footer"
import ThreeBackground from "@/components/three-background"

export const metadata = {
  title: "Hero EA - Email Access",
  description: "Professional email validation and access testing service",
}

export default function Home() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <ThreeBackground />
      <Header />
      <Hero />
      <EmailExamples />
      <Instructions />
      <Links />
      <Footer />
    </main>
  )
}

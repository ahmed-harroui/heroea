"use client"

import Logo3D from "./logo-3d"

export default function Header() {
  return (
    <header className="border-b border-border px-4 py-6 md:px-8">
      <div className="max-w-6xl mx-auto flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Logo3D />
          <h1 className="text-2xl md:text-3xl font-bold">Hero EA</h1>
        </div>
        <nav className="hidden md:flex gap-8">
          <a href="#examples" className="text-muted-foreground hover:text-foreground transition">
            Examples
          </a>
          <a href="#instructions" className="text-muted-foreground hover:text-foreground transition">
            Instructions
          </a>
          <a href="#links" className="text-muted-foreground hover:text-foreground transition">
            Resources
          </a>
        </nav>
      </div>
    </header>
  )
}

export default function Footer() {
  return (
    <footer className="border-t border-border px-4 py-8 md:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          <div>
            <h3 className="font-semibold mb-4">About Hero EA</h3>
            <p className="text-sm text-muted-foreground">
              Professional email validation and access testing service for individuals and enterprises.
            </p>
          </div>
          <div>
            <h3 className="font-semibold mb-4">Legal</h3>
            <p className="text-sm text-muted-foreground">
              For authorized testing only. All usage must comply with applicable laws and ethical guidelines.
            </p>
          </div>
          <div>
            <h3 className="font-semibold mb-4">Contact</h3>
            <p className="text-sm text-muted-foreground">
              Have questions? Get in touch with our support team for assistance.
            </p>
          </div>
        </div>

        <div className="border-t border-border pt-8 text-center text-sm text-muted-foreground">
          <p>&copy; 2025 Hero EA. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}

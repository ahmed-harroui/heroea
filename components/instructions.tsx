export default function Instructions() {
  return (
    <section id="instructions" className="px-4 py-16 md:py-24 md:px-8">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold mb-12">How to Use</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Step 1 */}
          <div className="bg-card border border-border rounded-lg p-6 md:p-8">
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center flex-shrink-0">
                <span className="font-bold text-primary-foreground">1</span>
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-2">Select Your Selfie</h3>
                <p className="text-muted-foreground">
                  Upload a clear, recent selfie photo for identity verification and profile setup.
                </p>
              </div>
            </div>
          </div>

          {/* Step 2 */}
          <div className="bg-card border border-border rounded-lg p-6 md:p-8">
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 bg-secondary rounded-full flex items-center justify-center flex-shrink-0">
                <span className="font-bold text-secondary-foreground">2</span>
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-2">Choose Email Addresses</h3>
                <p className="text-muted-foreground">
                  Select from available email addresses or add your own for testing and validation purposes.
                </p>
              </div>
            </div>
          </div>

          {/* Step 3 */}
          <div className="bg-card border border-border rounded-lg p-6 md:p-8">
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center flex-shrink-0">
                <span className="font-bold text-primary-foreground">3</span>
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-2">Verify & Validate</h3>
                <p className="text-muted-foreground">
                  Run comprehensive validation tests on your selected email addresses to ensure format and access
                  compliance.
                </p>
              </div>
            </div>
          </div>

          {/* Step 4 */}
          <div className="bg-card border border-border rounded-lg p-6 md:p-8">
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 bg-secondary rounded-full flex items-center justify-center flex-shrink-0">
                <span className="font-bold text-secondary-foreground">4</span>
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-2">Get Results</h3>
                <p className="text-muted-foreground">
                  Receive detailed reports and analytics on your email validation tests and access verifications.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

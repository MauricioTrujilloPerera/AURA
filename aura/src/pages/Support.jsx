export default function Support() {
    return (
      <div className="min-h-screen flex flex-col bg-gradient-to-b from-purple-900 via-purple-800 to-purple-950 text-white">
        {/* Page Header */}
        <header className="py-20 text-center">
          <h1 className="text-6xl font-lemon font-extrabold mb-4">
            Support
          </h1>
          <p className="text-xl max-w-2xl mx-auto">
            We’re here to help you with Aura. Find answers, contact us, or explore our FAQs.
          </p>
        </header>
  
        {/* Main Content */}
        <main className="flex-1 flex flex-col items-center px-6">
          <div className="w-full max-w-4xl bg-white/10 backdrop-blur-lg rounded-2xl shadow-xl p-10 space-y-8">
            <section>
              <h2 className="text-3xl font-lemon mb-4">Contact Us</h2>
              <p className="text-lg text-gray-200">
                Need help? Reach out anytime. We’ll get back to you within 24 hours.
              </p>
              <div className="mt-6">
                <button className="px-6 py-3 rounded-xl bg-white/20 cursor-pointer hover:bg-white/40 transition font-lemon text-white">
                  Send us a message
                </button>
              </div>
            </section>
  
            <section>
              <h2 className="text-3xl font-lemon mb-4">FAQs</h2>
              <ul className="list-disc list-inside space-y-2 text-gray-200">
                <li>How do I create an Aura account?</li>
                <li>How do I reset my password?</li>
                <li>How do I report a bug or issue?</li>
              </ul>
            </section>
          </div>
        </main>
      </div>
    );
  }  
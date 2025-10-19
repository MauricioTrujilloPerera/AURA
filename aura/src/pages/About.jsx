export default function About() {
    return (
      <div className="min-h-screen flex flex-col bg-gradient-to-b from-purple-900 via-purple-800 to-purple-950 text-white">
        {/* Page Header */}
        <header className="py-20 text-center">
          <h1 className="text-6xl font-lemon font-extrabold mb-4">
            About Aura
          </h1>
          <p className="text-xl max-w-2xl mx-auto">
            Aura is more than just a social media app — it’s a platform built
            on trust, fairness, and authentic community growth.
          </p>
        </header>
  
        {/* Main Content */}
        <main className="flex-1 flex flex-col items-center px-6">
          <div className="w-full max-w-5xl bg-white/10 backdrop-blur-lg rounded-2xl shadow-xl p-10 space-y-10">
            {/* Our Mission */}
            <section>
              <h2 className="text-3xl font-lemon mb-4">Our Mission</h2>
              <p className="text-lg text-gray-200 leading-relaxed">
                Aura was created to give people a fair space online — a place
                where your voice matters, your content is valued, and growth
                happens naturally, not through manipulation or algorithms that
                hold you back.  
              </p>
            </section>
  
            {/* Core Values */}
            <section>
              <h2 className="text-3xl font-lemon mb-4">Core Values</h2>
              <ul className="grid grid-cols-1 md:grid-cols-3 gap-6 text-gray-200">
                <li className="p-6 rounded-xl bg-white/5 hover:bg-white/15 transition">
                  <h3 className="text-xl font-lemon mb-2">Fairness</h3>
                  <p>
                    Everyone deserves equal opportunities to grow and connect
                    without hidden barriers.
                  </p>
                </li>
                <li className="p-6 rounded-xl bg-white/5 hover:bg-white/15 transition">
                  <h3 className="text-xl font-lemon mb-2">Trust</h3>
                  <p>
                    Aura is designed to build genuine trust between people,
                    keeping your community authentic.
                  </p>
                </li>
                <li className="p-6 rounded-xl bg-white/5 hover:bg-white/15 transition">
                  <h3 className="text-xl font-lemon mb-2">Community</h3>
                  <p>
                    Real growth comes from people supporting each other, not
                    competing for attention.
                  </p>
                </li>
              </ul>
            </section>
  
            {/* Vision */}
            <section>
              <h2 className="text-3xl font-lemon mb-4">Our Vision</h2>
              <p className="text-lg text-gray-200 leading-relaxed">
                We believe in a future where social platforms are designed for
                people, not profits. Aura is just the beginning of that change —
                where transparency, respect, and community come first.  
              </p>
            </section>
          </div>
        </main>
  
        <div className="text-center py-6 text-gray-300 text-sm"></div>
      </div>
    );
  }  
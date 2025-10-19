import { useEffect, useState } from "react";
import { auth, db } from "/firebase-config";
import { onAuthStateChanged, signOut } from "firebase/auth";
import { doc, getDoc } from "firebase/firestore";

export default function Homepage() {
  const [userEmail, setUserEmail] = useState("");
  const [username, setUsername] = useState("");
  const [phone, setPhone] = useState("");
  const [country, setCountry] = useState("");

  const handleLogout = async (e) => {
    e.preventDefault();
    try {
      await signOut(auth);

      // Clear any locally stored user data
      localStorage.removeItem("auraUser");

      // Reset local state
      setUsername("");
      setUserEmail("");
      setPhone("");
      setCountry("");

      // Redirect properly to login page
      window.location.href = "/login"; // must match your route
    } catch (error) {
      console.log("Logout Error: " + error.message);
    }
  };

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (u) => {
      // First, try local profile (fallback)
      const local = localStorage.getItem('auraUser');
      if (local) {
        try {
          const parsed = JSON.parse(local);
          setUsername(parsed.username || "");
          setUserEmail(parsed.email || "");
          setPhone(parsed.phone || "");
          setCountry(parsed.country || "");
        } catch (_) {}
      }

      setUserEmail(u?.email || (local && JSON.parse(local).email) || "user@example.com");
      if (u) {
        try {
          const snap = await getDoc(doc(db, "users", u.uid));
          if (snap.exists()) {
            const data = snap.data();
            setUsername(data.username || "");
            setPhone(data.phone || "");
            setCountry(data.country || "");
          }
        } catch (_) {}
      }
    });
    return () => unsubscribe();
  }, []);

  return (
    <div className="min-h-screen bg-[#120a24]">
      {/* Header */}
      <header className="sticky top-0 z-10 backdrop-blur-md bg-black/30 border-b border-white/10">
        <div className="max-w-4xl mx-auto px-4 h-14 flex items-center justify-between">
          <div className="text-white font-lemon text-xl">Aura</div>
          <div className="flex items-center gap-4">
            <div className="text-white/80 text-sm">{username || userEmail}</div>
            <button
              onClick={handleLogout}
              className="px-4 py-2 rounded-xl border border-white/20 bg-white/5 backdrop-blur-sm text-white font-lemon text-sm transition-all duration-300 ease-out hover:bg-white hover:text-black hover:border-white/40 hover:scale-105"
            >
              Sign out
            </button>
          </div>
        </div>
      </header>

      {/* Main content */}
      <main className="max-w-4xl mx-auto px-4 py-6 text-white">
        {/* Stories row */}
        <section className="mb-6">
          <div className="flex gap-4 overflow-x-auto no-scrollbar">
            {[...Array(8)].map((_, i) => (
              <div key={i} className="flex flex-col items-center gap-2 min-w-[64px]">
                <div className="w-16 h-16 rounded-full bg-black/40 border border-white/20" />
                <div className="w-14 h-2 rounded bg-white/10" />
              </div>
            ))}
          </div>
        </section>

        {/* Feed */}
        <section className="space-y-8">
          {[...Array(3)].map((_, i) => (
            <article key={i} className="rounded-2xl border border-white/10 bg-black/30 overflow-hidden">
              {/* Post header */}
              <div className="flex items-center gap-3 p-4">
                <div className="w-10 h-10 rounded-full bg-black/40 border border-white/20" />
                <div>
                  <div className="text-white text-sm font-semibold">username_{i + 1}</div>
                  <div className="text-white/60 text-xs">Location</div>
                </div>
              </div>

              {/* Media placeholder */}
              <div className="bg-[#1b1038] aspect-[4/5] w-full" />

              {/* Actions */}
              <div className="p-4">
                <div className="flex items-center gap-4 text-white/80 mb-3">
                  <span className="cursor-pointer">❤</span>
                  <span className="cursor-pointer">💬</span>
                  <span className="cursor-pointer">↗</span>
                </div>
                <div className="text-white text-sm">
                  <span className="font-semibold">username_{i + 1}</span>{" "}
                  <span className="text-white/80">This is a placeholder caption for design.</span>
                </div>
              </div>
            </article>
          ))}
        </section>
      </main>
    </div>
  );
}
import { useState, useEffect, useRef } from "react";
import StarField from "../components/StarField";
import Endorsements from "../components/Endorsements";

function Home() {
  const [scrollY, setScrollY] = useState(0);
  const finalSectionRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const section = finalSectionRef.current;
    if (!section) return;

    const items = section.querySelectorAll("[data-final-item]");
    items.forEach((el) => {
      el.classList.add("opacity-0", "translate-y-6");
      el.classList.remove("opacity-100", "translate-y-0");
    });

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const viewportTrigger =
            entry.boundingClientRect.top < window.innerHeight * 0.4;
          if (entry.isIntersecting && viewportTrigger) {
            items.forEach((el) => {
              el.classList.remove("opacity-0", "translate-y-6");
              el.classList.add("opacity-100", "translate-y-0");
            });
            observer.disconnect();
          }
        });
      },
      { threshold: 0.6, root: null, rootMargin: "0px 0px -20% 0px" }
    );

    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen relative overflow-hidden">
      <div
        className="fixed inset-0 -z-10 transition-all duration-300 ease-out"
        style={{
          background: `linear-gradient(180deg, 
            hsl(${320 + scrollY * 0.05}, 60%, ${Math.max(
            20,
            80 - scrollY * 0.02
          )}%) 0%, 
            hsl(${310 + scrollY * 0.08}, 55%, ${Math.max(
            15,
            60 - scrollY * 0.025
          )}%) 25%,
            hsl(${300 + scrollY * 0.1}, 50%, ${Math.max(
            10,
            40 - scrollY * 0.03
          )}%) 50%,
            hsl(${290 + scrollY * 0.12}, 45%, ${Math.max(
            8,
            25 - scrollY * 0.035
          )}%) 75%,
            hsl(0, 0%, 0%) 100%
          )`,
        }}
      />
      <StarField scrollY={scrollY} />

      <div className="relative z-10">
        <div className="flex flex-col items-center min-h-screen pt-16">
          {/* Hero Section */}
          <div className="h-screen flex flex-col items-center justify-center gap-5">
            <h1 className="text-6xl font-lemon text-white">Welcome to Aura</h1>
            <h1 className="text-xl font-lemon text-white">
              scroll down to learn more
            </h1>
          </div>

          <Endorsements />

          {/* How Aura Works */}
          <section
            ref={finalSectionRef}
            className="min-h-screen w-full flex flex-col items-center justify-center px-4"
          >
            <h2 className="text-4xl font-lemon text-white mb-10 text-center">
              How Aura Works
            </h2>

            <div className="w-full max-w-5xl grid grid-cols-4 gap-10">
              {/* Item 1 */}
              <div
                data-final-item
                className="opacity-0 translate-y-6 transition-all duration-2000 ease-out flex flex-col items-center gap-3"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth="1.5"
                  stroke="currentColor"
                  className="w-20 h-20 text-white/70"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M3 7.5 7.5 3m0 0L12 7.5M7.5 3v13.5m13.5 0L16.5 21m0 0L12 16.5m4.5 4.5V7.5"
                  />
                </svg>
                <p className="text-md text-white/80 text-center font-extralight">
                  endorse or reject - rate profiles, posts, stories, anything with a single vote
                </p>
              </div>

              {/* Item 2 */}
              <div
                data-final-item
                className="opacity-0 translate-y-6 transition-all duration-2000 ease-out flex flex-col items-center gap-3"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth="1.5"
                  stroke="currentColor"
                  className="w-20 h-20 text-white/70"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 0 1 3 19.875v-6.75ZM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 0 1-1.125-1.125V8.625ZM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 0 1-1.125-1.125V4.125Z"
                  />
                </svg>
                <p className="text-md text-white/80 text-center font-extralight">
                  see real growth, no inflated numbers because of popularity
                </p>
              </div>

              {/* Item 3 */}
              <div
                data-final-item
                className="opacity-0 translate-y-6 transition-all duration-2000 ease-out flex flex-col items-center gap-3"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth="1.5"
                  stroke="currentColor"
                  className="w-20 h-20 text-white/70"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M18 18.72a9.094 9.094 0 0 0 3.741-.479 3 3 0 0 0-4.682-2.72m.94 3.198.001.031c0 .225-.012.447-.037.666A11.944 11.944 0 0 1 12 21c-2.17 0-4.207-.576-5.963-1.584A6.062 6.062 0 0 1 6 18.719m12 0a5.971 5.971 0 0 0-.941-3.197m0 0A5.995 5.995 0 0 0 12 12.75a5.995 5.995 0 0 0-5.058 2.772m0 0a3 3 0 0 0-4.681 2.72 8.986 8.986 0 0 0 3.74.477m.94-3.197a5.971 5.971 0 0 0-.94 3.197M15 6.75a3 3 0 1 1-6 0 3 3 0 0 1 6 0Zm6 3a2.25 2.25 0 1 1-4.5 0 2.25 2.25 0 0 1 4.5 0Zm-13.5 0a2.25 2.25 0 1 1-4.5 0 2.25 2.25 0 0 1 4.5 0Z"
                  />
                </svg>
                <p className="text-md text-white/80 text-center font-extralight">
                  community growth - reputation is earned, not given or boosted
                </p>
              </div>

              {/* Item 4 */}
              <div
                data-final-item
                className="opacity-0 translate-y-6 transition-all duration-2000 ease-out flex flex-col items-center gap-3"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth="1.5"
                  stroke="currentColor"
                  className="w-20 h-20 text-white/70"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M12 3v17.25m0 0c-1.472 0-2.882.265-4.185.75M12 20.25c1.472 0 2.882.265 4.185.75M18.75 4.97A48.416 48.416 0 0 0 12 4.5c-2.291 0-4.545.16-6.75.47m13.5 0c1.01.143 2.01.317 3 .52m-3-.52 2.62 10.726c.122.499-.106 1.028-.589 1.202a5.988 5.988 0 0 1-2.031.352 5.988 5.988 0 0 1-2.031-.352c-.483-.174-.711-.703-.59-1.202L18.75 4.971Zm-16.5.52c.99-.203 1.99-.377 3-.52m0 0 2.62 10.726c.122.499-.106 1.028-.589 1.202a5.989 5.989 0 0 1-2.031.352 5.989 5.989 0 0 1-2.031-.352c-.483-.174-.711-.703-.59-1.202L5.25 4.971Z"
                  />
                </svg>
                <p className="text-md text-white/80 text-center font-extralight">
                  we believe in fairness and trust over popularity contests. your voice matters
                </p>
              </div>
            </div>

            <div className="w-full flex justify-center py-20">
              <div className="mt-1">
                <a
                  href="/login"
                  className="px-16 py-8 rounded-3xl border border-white/20 bg-white/5 backdrop-blur-sm text-white font-lemon font-semibold text-2xl transition-all duration-300 ease-out hover:bg-white hover:text-black hover:border-white/40 hover:scale-105"
                >
                  Get Started
                </a>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}

export default Home;
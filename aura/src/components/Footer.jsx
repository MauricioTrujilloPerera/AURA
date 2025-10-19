export default function FooterBottom() {
  return (
    <footer className="bg-black text-white">
      <div className="max-w-7xl mx-auto px-6 py-10 grid md:grid-cols-3 gap-8">
        {/* Brand */}
        <div>
          <h2 className="text-2xl font-bold text-white">Aura</h2>
          <p className="mt-2 text-sm text-gray-400">
            The social media app designed for connection, creativity, and
            community.
          </p>
        </div>

        {/* Navigation */}
        <div className="flex flex-col space-y-2">
          <h3 className="text-white font-semibold">Explore</h3>
          <a href="#" className="hover:text-white">
            Home
          </a>
          <a href="#" className="hover:text-white">
            Features
          </a>
          <a href="#" className="hover:text-white">
            About
          </a>
          <a href="#" className="hover:text-white">
            Contact
          </a>
        </div>

        {/* Download Links */}
        <div>
          <h3 className="text-white font-semibold mb-2">Get the App</h3>
          <div className="flex space-x-4">
            <a href="#">
              <img
                src="https://developer.apple.com/assets/elements/badges/download-on-the-app-store.svg"
                alt="Download on the App Store"
                className="h-10"
              />
            </a>

            <a href="#">
              <img
                src="https://upload.wikimedia.org/wikipedia/commons/7/78/Google_Play_Store_badge_EN.svg"
                alt="Google Play"
                className="h-10"
              />
            </a>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-gray-700 mt-8 py-4 text-center text-sm text-gray-500">
        © {new Date().getFullYear()} Aura. All rights reserved. ·
        <a href="#" className="hover:text-white ml-1">
          Privacy Policy
        </a>{" "}
        ·
        <a href="#" className="hover:text-white ml-1">
          Terms of Service
        </a>
      </div>
    </footer>
  );
}

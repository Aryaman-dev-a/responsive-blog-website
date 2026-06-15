import { Link } from "react-router-dom";

// Social Icons
const FacebookIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
    <path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z" />
  </svg>
);

const TwitterIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
    <path d="M23 3a10.9 10.9 0 01-3.14 1.53 4.48 4.48 0 00-7.86 3v1A10.66 10.66 0 013 4s-4 9 5 13a11.64 11.64 0 01-7 2c9 5 20 0 20-11.5a4.5 4.5 0 00-.08-.83A7.72 7.72 0 0023 3z" />
  </svg>
);

const InstagramIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37z" />
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
  </svg>
);

const LinkedInIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
    <path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-400 pt-12 pb-6 mt-12">
      <div className="max-w-5xl mx-auto px-4">

        {/* Top Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-10">

          {/* Column 1 — Brand */}
          <div>
            <div className="flex items-center gap-1.5 mb-3">
              <div className="bg-blue-600 text-white rounded px-1.5 py-0.5 font-bold text-lg leading-none">
                B
              </div>
              <span className="text-white font-bold text-xl">Blogs</span>
            </div>
            <p className="text-xs text-gray-400 leading-relaxed mb-4">
              A platform for writers and readers to share ideas, stories, and knowledge with the world.
            </p>
            {/* Social Icons */}
            <div className="flex items-center gap-3">
              <a href="#" className="text-gray-400 hover:text-blue-500 transition">
                <FacebookIcon />
              </a>
              <a href="#" className="text-gray-400 hover:text-sky-400 transition">
                <TwitterIcon />
              </a>
              <a href="#" className="text-gray-400 hover:text-pink-500 transition">
                <InstagramIcon />
              </a>
              <a href="#" className="text-gray-400 hover:text-blue-400 transition">
                <LinkedInIcon />
              </a>
            </div>
          </div>

          {/* Column 2 — Company */}
          <div>
            <h4 className="text-white text-sm font-semibold mb-4">Company</h4>
            <ul className="space-y-2">
              <li>
                <Link to="/" className="text-xs hover:text-white transition">Home</Link>
              </li>
              <li>
                <Link to="/about" className="text-xs hover:text-white transition">About us</Link>
              </li>
              <li>
                <Link to="/blogs" className="text-xs hover:text-white transition">Blogs</Link>
              </li>
              <li>
                <Link to="/contact" className="text-xs hover:text-white transition">Contact us</Link>
              </li>
            </ul>
          </div>

          {/* Column 3 — Quick Links */}
          <div>
            <h4 className="text-white text-sm font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <Link to="/login" className="text-xs hover:text-white transition">Login</Link>
              </li>
              <li>
                <Link to="/register" className="text-xs hover:text-white transition">Register</Link>
              </li>
              <li>
                <Link to="/forgot-password" className="text-xs hover:text-white transition">Forgot Password</Link>
              </li>
              <li>
                <Link to="/my-blogs" className="text-xs hover:text-white transition">My Blogs</Link>
              </li>
            </ul>
          </div>

          {/* Column 4 — Contact */}
          <div>
            <h4 className="text-white text-sm font-semibold mb-4">Contact</h4>
            <ul className="space-y-2">
              <li className="flex items-start gap-2">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-3.5 w-3.5 mt-0.5 shrink-0 text-blue-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                <span className="text-xs">123 Blog Street, New York, NY 10001</span>
              </li>
              <li className="flex items-center gap-2">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-3.5 w-3.5 shrink-0 text-blue-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                <span className="text-xs">support@bblogs.com</span>
              </li>
              <li className="flex items-center gap-2">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-3.5 w-3.5 shrink-0 text-blue-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                <span className="text-xs">+1 (555) 000-0000</span>
              </li>
            </ul>
          </div>

        </div>

        {/* Divider */}
        <div className="border-t border-gray-800 pt-5">
          <p className="text-center text-xs text-gray-500">
            © {new Date().getFullYear()} <span className="text-white font-medium">B Blogs</span>. All rights reserved.
          </p>
        </div>

      </div>
    </footer>
  );
}
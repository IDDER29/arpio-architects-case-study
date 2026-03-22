import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { SITE_CONTACT, SITE_SOCIALS } from "../data/site";

export default function Footer() {
  return (
    <footer className="bg-black text-white py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          <div className="lg:col-span-1">
            <h3 className="text-2xl font-bold mb-6">ARPIO</h3>
            <p className="text-gray-400 text-sm mb-8 leading-relaxed">
              Shaping the future of architecture through sustainable,
              innovative, and context-driven design solutions since 1995.
            </p>
            <div className="flex space-x-4">
              {SITE_SOCIALS.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noreferrer"
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  {social.name}
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-sm font-bold uppercase tracking-widest mb-6">
              Studio
            </h4>
            <ul className="space-y-4 text-gray-400 text-sm">
              <li>
                <Link
                  to="/about"
                  className="hover:text-white transition-colors"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  to="/projects"
                  className="hover:text-white transition-colors"
                >
                  Selected Works
                </Link>
              </li>
              <li>
                <Link
                  to="/conseil"
                  className="hover:text-white transition-colors"
                >
                  Strategic Consulting
                </Link>
              </li>
              <li>
                <Link
                  to="/awards"
                  className="hover:text-white transition-colors"
                >
                  Awards & Recognition
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-bold uppercase tracking-widest mb-6">
              Contact
            </h4>
            <ul className="space-y-4 text-gray-400 text-sm">
              <li>{SITE_CONTACT.city}</li>
              <li>
                <a
                  href={`mailto:${SITE_CONTACT.email}`}
                  className="hover:text-white transition-colors"
                >
                  {SITE_CONTACT.email}
                </a>
              </li>
              <li>
                <a
                  href={`tel:${SITE_CONTACT.phoneLink}`}
                  className="hover:text-white transition-colors"
                >
                  {SITE_CONTACT.phoneDisplay}
                </a>
              </li>
              <li className="pt-2">
                <Link
                  to="/contact"
                  className="text-white border-b border-white/30 hover:border-white pb-1 transition-colors"
                >
                  Get Directions
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-bold uppercase tracking-widest mb-6">
              Newsletter
            </h4>
            <p className="text-gray-400 text-sm mb-4">
              Subscribe to receive our latest insights, project updates, and
              architectural news.
            </p>
            <form
              className="flex flex-col gap-3"
              onSubmit={(e) => e.preventDefault()}
            >
              <input
                type="email"
                placeholder="Email address"
                className="bg-white/5 border border-white/10 text-white px-4 py-3 text-sm focus:outline-none focus:border-white/30 transition-colors"
                required
              />
              <button
                type="submit"
                className="bg-white text-black px-4 py-3 text-sm font-bold uppercase tracking-widest hover:bg-gray-200 transition-colors flex items-center justify-center gap-2"
              >
                Subscribe <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-16 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-gray-500">
          <p>
            &copy; {new Date().getFullYear()} ARPIO Architects. All rights
            reserved.
          </p>
          <div className="flex space-x-4 mt-4 md:mt-0">
            <Link to="/contact" className="hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <Link to="/contact" className="hover:text-white transition-colors">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

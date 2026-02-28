import { Link } from "@tanstack/react-router";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { SiFacebook, SiInstagram, SiLinkedin, SiX } from "react-icons/si";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-navy-dark text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Company info */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <img
                src="/assets/generated/hirenives-logo-transparent.dim_300x300.png"
                alt="Hirenives"
                className="h-10 w-10 object-contain"
              />
              <div>
                <div className="font-display font-bold text-lg text-white">
                  Hirenives
                </div>
                <div className="text-xs text-white/60">Talent Solution</div>
              </div>
            </div>
            <p className="text-white/70 text-sm font-body leading-relaxed mb-4">
              Connecting Talent. Creating Opportunities. Professional
              Recruitment & Staffing Solutions Across India.
            </p>
            <div className="flex items-center gap-3">
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white/60 hover:text-gold transition-colors"
                aria-label="LinkedIn"
              >
                <SiLinkedin className="h-5 w-5" />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white/60 hover:text-gold transition-colors"
                aria-label="Facebook"
              >
                <SiFacebook className="h-5 w-5" />
              </a>
              <a
                href="https://x.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white/60 hover:text-gold transition-colors"
                aria-label="Twitter/X"
              >
                <SiX className="h-5 w-5" />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white/60 hover:text-gold transition-colors"
                aria-label="Instagram"
              >
                <SiInstagram className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-display font-semibold text-white mb-4 text-base">
              Quick Links
            </h3>
            <ul className="space-y-2">
              <li>
                <Link
                  to="/home"
                  className="text-sm text-white/70 hover:text-gold transition-colors font-body"
                >
                  Home
                </Link>
              </li>
              <li>
                <a
                  href="/home#about"
                  className="text-sm text-white/70 hover:text-gold transition-colors font-body"
                >
                  About Us
                </a>
              </li>
              <li>
                <Link
                  to="/services"
                  className="text-sm text-white/70 hover:text-gold transition-colors font-body"
                >
                  Services
                </Link>
              </li>
              <li>
                <Link
                  to="/jobs"
                  className="text-sm text-white/70 hover:text-gold transition-colors font-body"
                >
                  Job Listings
                </Link>
              </li>
              <li>
                <Link
                  to="/contact"
                  className="text-sm text-white/70 hover:text-gold transition-colors font-body"
                >
                  Contact Us
                </Link>
              </li>
              <li>
                <Link
                  to="/candidate/login"
                  className="text-sm text-white/70 hover:text-gold transition-colors font-body"
                >
                  Candidate Portal
                </Link>
              </li>
              <li>
                <Link
                  to="/employer/login"
                  className="text-sm text-white/70 hover:text-gold transition-colors font-body"
                >
                  Employer Portal
                </Link>
              </li>
            </ul>
          </div>

          {/* Policies */}
          <div>
            <h3 className="font-display font-semibold text-white mb-4 text-base">
              Policies
            </h3>
            <ul className="space-y-2">
              <li>
                <Link
                  to="/privacy-policy"
                  className="text-sm text-white/70 hover:text-gold transition-colors font-body"
                >
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link
                  to="/terms"
                  className="text-sm text-white/70 hover:text-gold transition-colors font-body"
                >
                  Terms & Conditions
                </Link>
              </li>
              <li>
                <Link
                  to="/replacement-policy"
                  className="text-sm text-white/70 hover:text-gold transition-colors font-body"
                >
                  Replacement Policy
                </Link>
              </li>
              <li>
                <Link
                  to="/refund-policy"
                  className="text-sm text-white/70 hover:text-gold transition-colors font-body"
                >
                  Refund Policy
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact info */}
          <div>
            <h3 className="font-display font-semibold text-white mb-4 text-base">
              Contact Us
            </h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-2.5">
                <MapPin className="h-4 w-4 text-gold shrink-0 mt-0.5" />
                <span className="text-sm text-white/70 font-body">
                  Agra, Uttar Pradesh, India
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 text-gold shrink-0" />
                <a
                  href="tel:+919258688479"
                  className="text-sm text-white/70 hover:text-gold transition-colors font-body"
                >
                  +91-9258688479
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 text-gold shrink-0" />
                <a
                  href="mailto:hirenives555@gmail.com"
                  className="text-sm text-white/70 hover:text-gold transition-colors font-body"
                >
                  hirenives555@gmail.com
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock className="h-4 w-4 text-gold shrink-0 mt-0.5" />
                <span className="text-sm text-white/70 font-body">
                  Mon–Sat: 9 AM – 6 PM
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-white/50 font-body">
            © {currentYear} Hirenives Talent Solution. All rights reserved.
          </p>
          <p className="text-sm text-white/40 font-body">
            Built with ♥ using{" "}
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-gold transition-colors"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}

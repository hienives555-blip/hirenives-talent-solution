import { motion } from "motion/react";
import Footer from "../components/Footer";
import Navbar from "../components/Navbar";

export default function PrivacyPolicyPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        <section className="gradient-navy py-14">
          <div className="max-w-4xl mx-auto px-4 sm:px-6">
            <h1 className="font-display text-3xl sm:text-4xl font-bold text-white">
              Privacy Policy
            </h1>
            <p className="font-body text-white/60 mt-2">
              Last updated: January 2025
            </p>
          </div>
        </section>
        <section className="py-16 bg-white">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="max-w-4xl mx-auto px-4 sm:px-6 prose prose-slate max-w-none"
          >
            <div className="font-body text-foreground space-y-6">
              <section>
                <h2 className="font-display text-xl font-bold text-navy mb-3">
                  1. Information We Collect
                </h2>
                <p className="text-muted-foreground leading-relaxed">
                  Hirenives Talent Solution collects personal information that
                  you voluntarily provide when registering on our platform,
                  including your name, email address, phone number, location,
                  employment details, resume, and salary information. For
                  employers, we collect company information including company
                  name, address, industry, and contact details.
                </p>
              </section>

              <section>
                <h2 className="font-display text-xl font-bold text-navy mb-3">
                  2. How We Use Your Information
                </h2>
                <p className="text-muted-foreground leading-relaxed">
                  We use the collected information to:
                </p>
                <ul className="list-disc list-inside text-muted-foreground space-y-1 ml-4">
                  <li>Match candidates with relevant job opportunities</li>
                  <li>Provide employers with access to qualified candidates</li>
                  <li>Send notifications about application status updates</li>
                  <li>Improve our recruitment services and platform</li>
                  <li>Communicate important service updates</li>
                </ul>
              </section>

              <section>
                <h2 className="font-display text-xl font-bold text-navy mb-3">
                  3. Data Security
                </h2>
                <p className="text-muted-foreground leading-relaxed">
                  We implement industry-standard security measures to protect
                  your personal information. Our platform uses blockchain-based
                  authentication through Internet Identity, ensuring your
                  credentials are never stored on our servers. All data
                  transmission is encrypted using SSL/TLS protocols.
                </p>
              </section>

              <section>
                <h2 className="font-display text-xl font-bold text-navy mb-3">
                  4. Information Sharing
                </h2>
                <p className="text-muted-foreground leading-relaxed">
                  We do not sell, trade, or transfer your personal information
                  to third parties without your consent, except when required by
                  law or when necessary to provide our recruitment services.
                  Candidate profiles may be shared with registered employers
                  only for legitimate hiring purposes.
                </p>
              </section>

              <section>
                <h2 className="font-display text-xl font-bold text-navy mb-3">
                  5. Your Rights
                </h2>
                <p className="text-muted-foreground leading-relaxed">
                  You have the right to access, correct, or delete your personal
                  information at any time through your dashboard. You may also
                  contact us at hirenives555@gmail.com to exercise these rights
                  or request information about your stored data.
                </p>
              </section>

              <section>
                <h2 className="font-display text-xl font-bold text-navy mb-3">
                  6. Contact Us
                </h2>
                <p className="text-muted-foreground leading-relaxed">
                  For privacy-related concerns, contact us at
                  hirenives555@gmail.com or call +91-9258688479.
                </p>
              </section>
            </div>
          </motion.div>
        </section>
      </main>
      <Footer />
    </div>
  );
}

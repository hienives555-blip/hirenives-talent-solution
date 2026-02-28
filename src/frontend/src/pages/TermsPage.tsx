import { motion } from "motion/react";
import Footer from "../components/Footer";
import Navbar from "../components/Navbar";

export default function TermsPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        <section className="gradient-navy py-14">
          <div className="max-w-4xl mx-auto px-4 sm:px-6">
            <h1 className="font-display text-3xl sm:text-4xl font-bold text-white">
              Terms & Conditions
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
            className="max-w-4xl mx-auto px-4 sm:px-6"
          >
            <div className="font-body text-foreground space-y-6">
              <section>
                <h2 className="font-display text-xl font-bold text-navy mb-3">
                  1. Acceptance of Terms
                </h2>
                <p className="text-muted-foreground leading-relaxed">
                  By accessing and using the Hirenives Talent Solution platform,
                  you accept and agree to be bound by the terms and provisions
                  of this agreement. If you do not agree to these terms, please
                  do not use our services.
                </p>
              </section>

              <section>
                <h2 className="font-display text-xl font-bold text-navy mb-3">
                  2. Services
                </h2>
                <p className="text-muted-foreground leading-relaxed">
                  Hirenives Talent Solution provides recruitment and staffing
                  services connecting job seekers with employers. We act as an
                  intermediary and do not guarantee employment outcomes. Our
                  services include candidate screening, job matching, and
                  placement support.
                </p>
              </section>

              <section>
                <h2 className="font-display text-xl font-bold text-navy mb-3">
                  3. User Responsibilities
                </h2>
                <p className="text-muted-foreground leading-relaxed">
                  Users are responsible for providing accurate and truthful
                  information. Misrepresentation of qualifications, experience,
                  or company information may result in immediate termination of
                  account and potential legal action. Users must not use our
                  platform for fraudulent purposes.
                </p>
              </section>

              <section>
                <h2 className="font-display text-xl font-bold text-navy mb-3">
                  4. Employer Obligations
                </h2>
                <p className="text-muted-foreground leading-relaxed">
                  Employers agree to provide accurate job descriptions and
                  compensation details. Employers must not discriminate against
                  candidates based on age, gender, religion, caste, or
                  disability. All job postings are subject to review and
                  approval by our team.
                </p>
              </section>

              <section>
                <h2 className="font-display text-xl font-bold text-navy mb-3">
                  5. Limitation of Liability
                </h2>
                <p className="text-muted-foreground leading-relaxed">
                  Hirenives Talent Solution shall not be liable for any
                  indirect, incidental, or consequential damages arising from
                  the use of our services. Our total liability shall not exceed
                  the fees paid for our services.
                </p>
              </section>

              <section>
                <h2 className="font-display text-xl font-bold text-navy mb-3">
                  6. Governing Law
                </h2>
                <p className="text-muted-foreground leading-relaxed">
                  These terms shall be governed by the laws of India. Any
                  disputes shall be resolved in the courts of Agra, Uttar
                  Pradesh, India.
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

import { CheckCircle2 } from "lucide-react";
import { motion } from "motion/react";
import Footer from "../components/Footer";
import Navbar from "../components/Navbar";

export default function ReplacementPolicyPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        <section className="gradient-navy py-14">
          <div className="max-w-4xl mx-auto px-4 sm:px-6">
            <h1 className="font-display text-3xl sm:text-4xl font-bold text-white">
              Replacement Policy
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
              <div className="bg-gold/10 border border-gold/30 rounded-xl p-5 mb-8">
                <p className="text-navy font-body font-medium">
                  At Hirenives Talent Solution, we stand behind our placements.
                  Our replacement policy is designed to protect your investment
                  and ensure long-term hiring success.
                </p>
              </div>

              <section>
                <h2 className="font-display text-xl font-bold text-navy mb-3">
                  Replacement Guarantee
                </h2>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  We offer replacement support for candidates placed through our
                  agency within the agreed replacement period as specified in
                  the recruitment agreement between Hirenives and the employer.
                </p>
                <div className="space-y-3">
                  {[
                    "Replacement is applicable if the placed candidate leaves the organization within the guarantee period",
                    "The employer must notify us within 7 days of the candidate's departure",
                    "Replacement is provided at no additional cost within the guarantee period",
                    "The replacement period typically ranges from 30–90 days based on the level of the role",
                    "Executive and leadership roles may have extended replacement guarantees",
                  ].map((item) => (
                    <div key={item} className="flex items-start gap-3">
                      <CheckCircle2 className="h-5 w-5 text-gold shrink-0 mt-0.5" />
                      <p className="text-muted-foreground">{item}</p>
                    </div>
                  ))}
                </div>
              </section>

              <section>
                <h2 className="font-display text-xl font-bold text-navy mb-3">
                  Conditions for Replacement
                </h2>
                <p className="text-muted-foreground leading-relaxed">
                  Replacement is applicable under the following conditions:
                </p>
                <ul className="list-disc list-inside text-muted-foreground space-y-1 ml-4 mt-2">
                  <li>
                    Candidate voluntarily resigns during the guarantee period
                  </li>
                  <li>
                    Candidate performance does not meet the agreed role
                    requirements
                  </li>
                  <li>
                    Misrepresentation of qualifications discovered post-joining
                  </li>
                </ul>
              </section>

              <section>
                <h2 className="font-display text-xl font-bold text-navy mb-3">
                  Exclusions
                </h2>
                <p className="text-muted-foreground leading-relaxed">
                  Replacement is not applicable in cases of:
                </p>
                <ul className="list-disc list-inside text-muted-foreground space-y-1 ml-4 mt-2">
                  <li>
                    Termination due to organizational restructuring or layoffs
                  </li>
                  <li>Changes in job role or responsibilities after joining</li>
                  <li>Force majeure events</li>
                  <li>Outstanding invoices from the employer</li>
                </ul>
              </section>

              <section>
                <h2 className="font-display text-xl font-bold text-navy mb-3">
                  Contact for Replacement
                </h2>
                <p className="text-muted-foreground leading-relaxed">
                  To initiate a replacement request, contact us at
                  hirenives555@gmail.com with your company details, placed
                  candidate information, and reason for replacement request.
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

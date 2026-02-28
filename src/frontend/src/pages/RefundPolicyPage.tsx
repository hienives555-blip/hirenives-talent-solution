import { motion } from "motion/react";
import Footer from "../components/Footer";
import Navbar from "../components/Navbar";

export default function RefundPolicyPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        <section className="gradient-navy py-14">
          <div className="max-w-4xl mx-auto px-4 sm:px-6">
            <h1 className="font-display text-3xl sm:text-4xl font-bold text-white">
              Refund Policy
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
                  General Refund Policy
                </h2>
                <p className="text-muted-foreground leading-relaxed">
                  Hirenives Talent Solution operates on a success-based fee
                  model for most recruitment services. Fees are typically due
                  upon successful placement of a candidate. Our refund policy is
                  designed to be fair and transparent for all parties.
                </p>
              </section>

              <section>
                <h2 className="font-display text-xl font-bold text-navy mb-3">
                  Eligible Refund Scenarios
                </h2>
                <div className="space-y-4">
                  {[
                    {
                      title: "Candidate Does Not Join",
                      desc: "If a placed candidate fails to join after accepting the offer through no fault of the employer, we will provide a full refund of recruitment fees or provide a replacement at no additional charge.",
                    },
                    {
                      title: "Duplicate Submission",
                      desc: "If we submit a candidate profile that was already independently known to the employer, a full refund will be issued upon verification.",
                    },
                    {
                      title: "Service Non-Delivery",
                      desc: "If we are unable to deliver the agreed recruitment services within the stipulated timeframe, a pro-rata refund will be considered.",
                    },
                  ].map((item) => (
                    <div
                      key={item.title}
                      className="bg-secondary rounded-xl p-5 border border-border"
                    >
                      <h3 className="font-body font-semibold text-navy mb-2">
                        {item.title}
                      </h3>
                      <p className="font-body text-sm text-muted-foreground">
                        {item.desc}
                      </p>
                    </div>
                  ))}
                </div>
              </section>

              <section>
                <h2 className="font-display text-xl font-bold text-navy mb-3">
                  Non-Refundable Situations
                </h2>
                <ul className="list-disc list-inside text-muted-foreground space-y-2 ml-4">
                  <li>Retainer fees paid for dedicated recruitment support</li>
                  <li>
                    Fees after candidate successfully completes the probation
                    period
                  </li>
                  <li>
                    Cases where employer changes hiring requirements
                    post-submission
                  </li>
                  <li>Administrative and processing fees</li>
                </ul>
              </section>

              <section>
                <h2 className="font-display text-xl font-bold text-navy mb-3">
                  Refund Process
                </h2>
                <p className="text-muted-foreground leading-relaxed">
                  Refund requests must be submitted in writing to
                  hirenives555@gmail.com within 15 days of the qualifying event.
                  Approved refunds will be processed within 7–14 business days
                  via the original payment method.
                </p>
              </section>

              <section>
                <h2 className="font-display text-xl font-bold text-navy mb-3">
                  Disputes
                </h2>
                <p className="text-muted-foreground leading-relaxed">
                  For refund disputes, please contact our team at +91-9258688479
                  or hirenives555@gmail.com. We aim to resolve all disputes
                  within 10 business days through mutual discussion.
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

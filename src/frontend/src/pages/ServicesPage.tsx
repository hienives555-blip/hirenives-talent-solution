import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useNavigate } from "@tanstack/react-router";
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  Code2,
  Headphones,
  Stethoscope,
  Target,
  TrendingUp,
} from "lucide-react";
import { motion } from "motion/react";
import Footer from "../components/Footer";
import Navbar from "../components/Navbar";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0 },
};

const stagger = {
  visible: { transition: { staggerChildren: 0.08 } },
};

const SERVICES = [
  {
    icon: Headphones,
    title: "BPO & KPO Hiring",
    color: "bg-blue-50 text-blue-700",
    roles: [
      "Customer Support Executives",
      "International & Domestic Voice Process",
      "Non-Voice Process",
      "Technical Support Representatives",
      "Team Leaders",
      "Quality Analysts",
      "Process Trainers",
    ],
  },
  {
    icon: TrendingUp,
    title: "Finance & Accounts",
    color: "bg-green-50 text-green-700",
    roles: [
      "Account Executives",
      "Accountants",
      "Senior Accountants",
      "GST & Taxation Executives",
      "Financial Analysts",
      "Audit Assistants",
      "Accounts Managers",
      "CFO-Level Professionals",
    ],
  },
  {
    icon: Building2,
    title: "Corporate & Office",
    color: "bg-purple-50 text-purple-700",
    roles: [
      "HR Executives",
      "HR Managers",
      "Recruiters",
      "Business Development Executives",
      "Sales Managers",
      "Marketing Executives",
      "Operations Managers",
      "Administrative Staff",
      "Office Coordinators",
    ],
  },
  {
    icon: Stethoscope,
    title: "Healthcare & Medical",
    color: "bg-red-50 text-red-700",
    roles: [
      "MBBS Doctors",
      "MD/MS Specialists",
      "Consultants",
      "Nursing Staff",
      "Hospital Administrators",
      "Lab Technicians",
    ],
  },
  {
    icon: Code2,
    title: "IT & Technical",
    color: "bg-indigo-50 text-indigo-700",
    roles: [
      "Software Developers",
      "Web Developers",
      "Data Analysts",
      "IT Support Engineers",
      "System Administrators",
      "Technical Project Managers",
    ],
  },
  {
    icon: Target,
    title: "Sales & Marketing",
    color: "bg-orange-50 text-orange-700",
    roles: [
      "Field Sales Executives",
      "Area Sales Managers",
      "Business Development Managers",
      "Digital Marketing Executives",
      "Social Media Managers",
    ],
  },
];

const EXPERIENCE_LEVELS = [
  {
    title: "Fresher Hiring",
    badge: "Entry",
    badgeColor: "bg-green-100 text-green-700",
    items: [
      "Graduate / Postgraduate Freshers",
      "MBA Freshers",
      "Technical & Non-Technical Freshers",
      "Internship to Full-Time Placement",
    ],
  },
  {
    title: "1–3 Years Experience",
    badge: "Junior",
    badgeColor: "bg-blue-100 text-blue-700",
    items: [
      "Junior Professionals",
      "Skill-Based Hiring",
      "Fast-Track Placement",
    ],
  },
  {
    title: "3–5 Years Mid-Level",
    badge: "Mid",
    badgeColor: "bg-yellow-100 text-yellow-700",
    items: [
      "Mid-Level Professionals",
      "Team Lead Roles",
      "Specialized Domain Experts",
    ],
  },
  {
    title: "5–10 Years Senior",
    badge: "Senior",
    badgeColor: "bg-orange-100 text-orange-700",
    items: ["Senior Professionals", "Project Managers", "Department Heads"],
  },
  {
    title: "10+ Years Leadership",
    badge: "Leadership",
    badgeColor: "bg-red-100 text-red-700",
    items: [
      "Directors & VP Level",
      "CXO & C-Suite",
      "Strategic Leadership Roles",
    ],
  },
];

const APPROACH_STEPS = [
  "Candidate Screening & Shortlisting",
  "Structured Interview Coordination",
  "Background Verification Support",
  "Skill Assessment",
  "Replacement Support (as per agreement)",
  "Fast Turnaround Hiring",
];

export default function ServicesPage() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        {/* Hero */}
        <section className="gradient-navy py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <motion.div initial="hidden" animate="visible" variants={stagger}>
              <motion.span
                variants={fadeUp}
                className="inline-block text-gold font-body font-semibold text-sm tracking-widest uppercase mb-4"
              >
                Our Expertise
              </motion.span>
              <motion.h1
                variants={fadeUp}
                className="font-display text-4xl sm:text-5xl font-bold text-white mb-6"
              >
                Recruitment Services
              </motion.h1>
              <motion.p
                variants={fadeUp}
                className="font-body text-lg text-white/70 max-w-2xl mx-auto"
              >
                End-to-end recruitment solutions across multiple industries —
                supporting both fresher and experienced professionals from
                entry-level to senior leadership.
              </motion.p>
            </motion.div>
          </div>
        </section>

        {/* Services Grid */}
        <section className="section-padding bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.1 }}
              variants={stagger}
            >
              <motion.div variants={fadeUp} className="text-center mb-12">
                <h2 className="font-display text-3xl sm:text-4xl font-bold text-navy">
                  Industries We Hire For
                </h2>
              </motion.div>

              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {SERVICES.map((service) => (
                  <motion.div key={service.title} variants={fadeUp}>
                    <Card className="h-full border-border hover:border-gold hover:shadow-navy transition-all duration-300">
                      <CardContent className="p-6">
                        <div
                          className={`inline-flex items-center justify-center h-12 w-12 rounded-xl mb-4 ${service.color}`}
                        >
                          <service.icon className="h-6 w-6" />
                        </div>
                        <h3 className="font-body font-bold text-navy text-lg mb-4">
                          {service.title}
                        </h3>
                        <ul className="space-y-2">
                          {service.roles.map((role) => (
                            <li key={role} className="flex items-start gap-2">
                              <CheckCircle2 className="h-4 w-4 text-gold shrink-0 mt-0.5" />
                              <span className="font-body text-sm text-muted-foreground">
                                {role}
                              </span>
                            </li>
                          ))}
                        </ul>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </section>

        {/* Experience Levels */}
        <section className="section-padding bg-secondary/50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              variants={stagger}
            >
              <motion.div variants={fadeUp} className="text-center mb-12">
                <span className="text-gold font-body font-semibold text-sm tracking-widest uppercase mb-3 block">
                  Experience Levels
                </span>
                <h2 className="font-display text-3xl sm:text-4xl font-bold text-navy">
                  Hiring for All Experience Levels
                </h2>
              </motion.div>

              <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
                {EXPERIENCE_LEVELS.map((level) => (
                  <motion.div key={level.title} variants={fadeUp}>
                    <Card className="h-full border-border hover:border-gold transition-all">
                      <CardContent className="p-5">
                        <Badge
                          className={`mb-3 text-xs font-body ${level.badgeColor} border-0`}
                        >
                          {level.badge}
                        </Badge>
                        <h3 className="font-body font-semibold text-navy text-sm mb-3">
                          {level.title}
                        </h3>
                        <ul className="space-y-1.5">
                          {level.items.map((item) => (
                            <li key={item} className="flex items-start gap-1.5">
                              <ArrowRight className="h-3.5 w-3.5 text-gold shrink-0 mt-0.5" />
                              <span className="font-body text-xs text-muted-foreground">
                                {item}
                              </span>
                            </li>
                          ))}
                        </ul>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </section>

        {/* Organizational Levels */}
        <section className="section-padding bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              variants={stagger}
              className="grid lg:grid-cols-2 gap-12 items-center"
            >
              <motion.div variants={fadeUp}>
                <span className="text-gold font-body font-semibold text-sm tracking-widest uppercase mb-3 block">
                  Organizational Structure
                </span>
                <h2 className="font-display text-3xl sm:text-4xl font-bold text-navy mb-6">
                  Levels We Cover
                </h2>
                <p className="font-body text-muted-foreground mb-6">
                  We support hiring at every level of the corporate structure —
                  ensuring the right talent at every tier of your organization.
                </p>
                <div className="space-y-3">
                  {[
                    {
                      level: "Entry-Level",
                      desc: "Freshers & Junior Executives",
                    },
                    {
                      level: "Junior Management",
                      desc: "Team Leads & Supervisors",
                    },
                    {
                      level: "Mid-Level Management",
                      desc: "Managers & Senior Managers",
                    },
                    { level: "Senior Management", desc: "Directors & VPs" },
                    {
                      level: "C-Suite / Leadership",
                      desc: "CEO, CFO, CTO & Strategic Roles",
                    },
                  ].map((item, i) => (
                    <div key={item.level} className="flex items-center gap-4">
                      <div className="w-8 h-8 rounded-full bg-navy/10 flex items-center justify-center text-navy font-bold text-sm shrink-0">
                        {i + 1}
                      </div>
                      <div>
                        <div className="font-body font-semibold text-navy text-sm">
                          {item.level}
                        </div>
                        <div className="font-body text-xs text-muted-foreground">
                          {item.desc}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>

              <motion.div variants={fadeUp}>
                <span className="text-gold font-body font-semibold text-sm tracking-widest uppercase mb-3 block">
                  Our Process
                </span>
                <h2 className="font-display text-3xl sm:text-4xl font-bold text-navy mb-6">
                  Recruitment Approach
                </h2>
                <div className="space-y-4">
                  {APPROACH_STEPS.map((step, i) => (
                    <div
                      key={step}
                      className="flex items-center gap-4 p-4 rounded-xl bg-secondary border border-border hover:border-gold transition-colors"
                    >
                      <div className="w-9 h-9 bg-navy rounded-xl flex items-center justify-center text-white font-bold text-sm shrink-0">
                        {String(i + 1).padStart(2, "0")}
                      </div>
                      <span className="font-body text-sm font-medium text-navy">
                        {step}
                      </span>
                    </div>
                  ))}
                </div>
              </motion.div>
            </motion.div>
          </div>
        </section>

        {/* CTA */}
        <section className="gradient-navy py-16">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-white mb-4">
              Ready to Find the Perfect Match?
            </h2>
            <p className="font-body text-white/70 mb-8">
              Whether you&apos;re hiring talent or seeking your next
              opportunity, we&apos;re here to help.
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <Button
                size="lg"
                onClick={() => void navigate({ to: "/jobs" })}
                className="bg-gold text-[oklch(0.15_0.04_245)] hover:opacity-90 font-body font-semibold"
              >
                Browse Jobs
              </Button>
              <Button
                size="lg"
                variant="outline"
                onClick={() => void navigate({ to: "/contact" })}
                className="border-white text-white hover:bg-white hover:text-navy font-body font-semibold"
              >
                Contact Us
              </Button>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}

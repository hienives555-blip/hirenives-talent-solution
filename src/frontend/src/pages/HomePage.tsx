import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useNavigate } from "@tanstack/react-router";
import {
  Briefcase,
  Building,
  Building2,
  CheckCircle2,
  Database,
  GraduationCap,
  MessageSquare,
  Rocket,
  RotateCcw,
  ShoppingCart,
  Stethoscope,
  TrendingUp,
  Users,
  Zap,
} from "lucide-react";
import { motion } from "motion/react";
import Footer from "../components/Footer";
import Navbar from "../components/Navbar";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0 },
};

const stagger = {
  visible: { transition: { staggerChildren: 0.1 } },
};

const WHY_CHOOSE_US = [
  {
    icon: Database,
    title: "Strong Candidate Database",
    desc: "Access to a vast pool of pre-screened professionals across all industries.",
  },
  {
    icon: Zap,
    title: "Fast Turnaround Time",
    desc: "We deliver qualified candidates quickly without compromising on quality.",
  },
  {
    icon: MessageSquare,
    title: "Transparent Communication",
    desc: "Regular updates and clear communication throughout the hiring process.",
  },
  {
    icon: Users,
    title: "Dedicated Recruitment Support",
    desc: "A dedicated team manages every aspect of your hiring requirements.",
  },
  {
    icon: RotateCcw,
    title: "Replacement Policy",
    desc: "Assured replacement support as per agreement to protect your investment.",
  },
  {
    icon: Briefcase,
    title: "Industry-Specific Expertise",
    desc: "Specialized recruiters with deep domain knowledge in each sector.",
  },
];

const INDUSTRIES = [
  {
    icon: Stethoscope,
    label: "Healthcare & Hospitals",
    desc: "Doctors, Nurses, Administrators",
  },
  {
    icon: Building2,
    label: "Corporate Offices",
    desc: "HR, Admin, Operations, Finance",
  },
  {
    icon: ShoppingCart,
    label: "Sales & Marketing",
    desc: "Field Executives, BDMs, Digital Marketing",
  },
  {
    icon: TrendingUp,
    label: "Finance & Accounts",
    desc: "Accountants, Analysts, CFO-Level",
  },
  {
    icon: GraduationCap,
    label: "Education Sector",
    desc: "Faculty, Counselors, Administrators",
  },
  {
    icon: Rocket,
    label: "Startups & SMEs",
    desc: "Versatile professionals for growing businesses",
  },
];

export default function HomePage() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        {/* ─── Hero Section ────────────────────────────────────── */}
        <section
          className="relative min-h-[90vh] flex items-center"
          style={{
            backgroundImage:
              "url('/assets/generated/hero-bg.dim_1400x700.jpg')",
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-[oklch(0.15_0.065_248/0.90)] via-[oklch(0.18_0.065_248/0.78)] to-[oklch(0.20_0.05_248/0.50)]" />

          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
            <motion.div
              initial="hidden"
              animate="visible"
              variants={stagger}
              className="max-w-2xl"
            >
              <motion.div variants={fadeUp} className="mb-4">
                <span className="inline-block bg-gold/20 border border-gold/40 text-gold text-xs font-body font-semibold tracking-widest uppercase px-4 py-1.5 rounded-full">
                  Recruitment & Staffing Agency
                </span>
              </motion.div>

              <motion.h1
                variants={fadeUp}
                className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6"
              >
                Strategic Hiring Solutions for{" "}
                <span className="text-gold">Growing Businesses</span>
              </motion.h1>

              <motion.p
                variants={fadeUp}
                className="font-body text-lg text-white/80 leading-relaxed mb-8"
              >
                We help organizations hire the right professionals faster,
                smarter, and more efficiently. From entry-level to C-suite
                across healthcare, corporate, IT, and more.
              </motion.p>

              <motion.div variants={fadeUp} className="flex flex-wrap gap-4">
                <Button
                  size="lg"
                  onClick={() => void navigate({ to: "/employer/register" })}
                  className="bg-gold text-[oklch(0.15_0.04_245)] hover:opacity-90 font-body font-semibold shadow-gold"
                >
                  Hire Talent
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  onClick={() => void navigate({ to: "/candidate/register" })}
                  className="border-white text-white hover:bg-white hover:text-navy font-body font-semibold"
                >
                  Submit Resume
                </Button>
              </motion.div>

              <motion.div
                variants={fadeUp}
                className="mt-12 flex flex-wrap gap-8"
              >
                {[
                  { label: "Candidates Placed", value: "5,000+" },
                  { label: "Employers Served", value: "200+" },
                  { label: "Industries Covered", value: "10+" },
                ].map((stat) => (
                  <div key={stat.label}>
                    <div className="font-display text-3xl font-bold text-gold">
                      {stat.value}
                    </div>
                    <div className="font-body text-sm text-white/60">
                      {stat.label}
                    </div>
                  </div>
                ))}
              </motion.div>
            </motion.div>
          </div>
        </section>

        {/* ─── About Us Section ────────────────────────────────── */}
        <section id="about" className="section-padding bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              variants={stagger}
              className="grid lg:grid-cols-2 gap-12 items-center"
            >
              <motion.div variants={fadeUp}>
                <span className="text-gold font-body font-semibold text-sm tracking-widest uppercase mb-3 block">
                  About Us
                </span>
                <h2 className="font-display text-3xl sm:text-4xl font-bold text-navy mb-6 leading-tight">
                  Who We Are
                </h2>
                <p className="font-body text-muted-foreground leading-relaxed mb-4">
                  Hirenives Talent Solution is a professionally managed
                  recruitment and staffing firm based in Agra, Uttar Pradesh. We
                  specialize in identifying, screening, and placing qualified
                  professionals across healthcare, corporate, and emerging
                  industries.
                </p>
                <p className="font-body text-muted-foreground leading-relaxed mb-6">
                  Our approach is structured, transparent, and result-driven —
                  ensuring both employers and candidates achieve long-term
                  success. We believe that the right match between talent and
                  opportunity is the foundation of every thriving organization.
                </p>
                <div className="flex flex-wrap gap-3">
                  {[
                    "Healthcare",
                    "Corporate",
                    "IT & Tech",
                    "Finance",
                    "Sales",
                  ].map((tag) => (
                    <span
                      key={tag}
                      className="inline-block bg-secondary text-navy text-sm font-body font-medium px-3 py-1 rounded-full border border-border"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </motion.div>

              <motion.div variants={fadeUp} className="grid grid-cols-2 gap-4">
                {[
                  {
                    icon: Building,
                    label: "Based in Agra, UP",
                    desc: "Serving pan-India recruitment needs",
                  },
                  {
                    icon: Users,
                    label: "End-to-End Hiring",
                    desc: "From sourcing to onboarding support",
                  },
                  {
                    icon: CheckCircle2,
                    label: "Quality Assurance",
                    desc: "Rigorous screening & verification",
                  },
                  {
                    icon: Briefcase,
                    label: "Multi-Sector Expertise",
                    desc: "Healthcare to IT & beyond",
                  },
                ].map((item) => (
                  <div
                    key={item.label}
                    className="bg-secondary rounded-xl p-5 border border-border hover:border-gold transition-colors"
                  >
                    <item.icon className="h-6 w-6 text-gold mb-3" />
                    <div className="font-body font-semibold text-navy text-sm mb-1">
                      {item.label}
                    </div>
                    <div className="font-body text-muted-foreground text-xs">
                      {item.desc}
                    </div>
                  </div>
                ))}
              </motion.div>
            </motion.div>
          </div>
        </section>

        {/* ─── Why Choose Us ───────────────────────────────────── */}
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
                  Our Advantage
                </span>
                <h2 className="font-display text-3xl sm:text-4xl font-bold text-navy">
                  Why Choose Us
                </h2>
              </motion.div>

              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {WHY_CHOOSE_US.map((item, i) => (
                  <motion.div
                    key={item.title}
                    variants={fadeUp}
                    transition={{ delay: i * 0.05 }}
                  >
                    <Card className="h-full border-border hover:border-gold hover:shadow-navy transition-all duration-300 group">
                      <CardContent className="p-6">
                        <div className="h-12 w-12 bg-navy/10 rounded-xl flex items-center justify-center mb-4 group-hover:bg-gold/20 transition-colors">
                          <item.icon className="h-6 w-6 text-navy group-hover:text-gold transition-colors" />
                        </div>
                        <h3 className="font-body font-semibold text-navy mb-2">
                          {item.title}
                        </h3>
                        <p className="font-body text-sm text-muted-foreground leading-relaxed">
                          {item.desc}
                        </p>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </section>

        {/* ─── Industries We Serve ─────────────────────────────── */}
        <section className="section-padding bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              variants={stagger}
            >
              <motion.div variants={fadeUp} className="text-center mb-12">
                <span className="text-gold font-body font-semibold text-sm tracking-widest uppercase mb-3 block">
                  Sectors
                </span>
                <h2 className="font-display text-3xl sm:text-4xl font-bold text-navy">
                  Industries We Serve
                </h2>
              </motion.div>

              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {INDUSTRIES.map((industry, i) => (
                  <motion.div
                    key={industry.label}
                    variants={fadeUp}
                    transition={{ delay: i * 0.05 }}
                    className="group cursor-pointer"
                    onClick={() => void navigate({ to: "/services" })}
                  >
                    <div className="relative overflow-hidden rounded-xl border border-border p-6 bg-white hover:bg-navy hover:border-navy transition-all duration-300 shadow-xs hover:shadow-navy">
                      <div className="h-14 w-14 bg-gold/10 rounded-2xl flex items-center justify-center mb-4 group-hover:bg-white/10 transition-colors">
                        <industry.icon className="h-7 w-7 text-gold group-hover:text-gold" />
                      </div>
                      <h3 className="font-body font-semibold text-navy group-hover:text-white mb-1 transition-colors">
                        {industry.label}
                      </h3>
                      <p className="font-body text-sm text-muted-foreground group-hover:text-white/70 transition-colors">
                        {industry.desc}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </section>

        {/* ─── CTA Section ─────────────────────────────────────── */}
        <section className="section-padding gradient-navy">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={stagger}
            >
              <motion.h2
                variants={fadeUp}
                className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4"
              >
                Looking to <span className="text-gold">Hire or Get Hired?</span>
              </motion.h2>
              <motion.p
                variants={fadeUp}
                className="font-body text-lg text-white/70 mb-10 max-w-xl mx-auto"
              >
                Take the next step toward building your dream team or landing
                your dream job.
              </motion.p>
              <motion.div
                variants={fadeUp}
                className="flex flex-wrap gap-4 justify-center"
              >
                <Button
                  size="lg"
                  onClick={() => void navigate({ to: "/employer/register" })}
                  className="bg-gold text-[oklch(0.15_0.04_245)] hover:opacity-90 font-body font-semibold px-8 shadow-gold"
                >
                  Post a Job
                </Button>
                <Button
                  size="lg"
                  onClick={() => void navigate({ to: "/jobs" })}
                  variant="outline"
                  className="border-white text-white hover:bg-white hover:text-navy font-body font-semibold px-8"
                >
                  Apply Now
                </Button>
                <Button
                  size="lg"
                  onClick={() => void navigate({ to: "/contact" })}
                  variant="ghost"
                  className="text-white/80 hover:text-white hover:bg-white/10 font-body font-semibold px-8"
                >
                  Contact Us
                </Button>
              </motion.div>
            </motion.div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}

import { Button } from "@/components/ui/button";
import { useNavigate } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { motion } from "motion/react";
import { useEffect, useState } from "react";

const SPLASH_SEEN_KEY = "hirenives_splash_seen";

export default function WelcomePage() {
  const navigate = useNavigate();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    // Check if already seen
    const seen = localStorage.getItem(SPLASH_SEEN_KEY);
    if (seen) {
      void navigate({ to: "/home", replace: true });
      return;
    }
    // Trigger animation
    const t = setTimeout(() => setVisible(true), 100);
    return () => clearTimeout(t);
  }, [navigate]);

  const handleEnter = () => {
    localStorage.setItem(SPLASH_SEEN_KEY, "1");
    void navigate({ to: "/home" });
  };

  return (
    <div
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden"
      style={{
        backgroundImage: "url('/assets/generated/welcome-bg.dim_1400x900.jpg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      {/* Dark overlay with gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-[oklch(0.15_0.065_248/0.85)] via-[oklch(0.18_0.065_248/0.75)] to-[oklch(0.12_0.04_248/0.90)]" />

      {/* Decorative gold lines */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div
          className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-full opacity-20"
          style={{
            background:
              "linear-gradient(to bottom, transparent, oklch(0.72 0.12 80), transparent)",
          }}
        />
        <div
          className="absolute bottom-0 left-0 right-0 h-px opacity-30"
          style={{
            background:
              "linear-gradient(to right, transparent, oklch(0.72 0.12 80), transparent)",
          }}
        />
      </div>

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center text-center px-6 max-w-2xl">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={visible ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="mb-8"
        >
          <img
            src="/assets/generated/hirenives-logo-transparent.dim_300x300.png"
            alt="Hirenives Talent Solution"
            className="h-28 w-28 mx-auto object-contain drop-shadow-2xl"
          />
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={visible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.3, ease: "easeOut" }}
          className="font-display text-4xl sm:text-5xl md:text-6xl font-bold text-white mb-3 leading-tight"
        >
          Hirenives
          <span className="block text-gold">Talent Solution</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={visible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.5, ease: "easeOut" }}
          className="font-body text-xl text-white/90 font-medium mb-2"
        >
          Connecting Talent. Creating Opportunities.
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={visible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.65, ease: "easeOut" }}
          className="font-body text-base text-white/60 mb-10"
        >
          Professional Recruitment & Staffing Solutions Across India
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={visible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.8, ease: "easeOut" }}
        >
          <Button
            onClick={handleEnter}
            size="lg"
            className="bg-gold text-[oklch(0.15_0.04_245)] hover:opacity-90 font-body font-semibold text-base px-8 py-3 gap-2 shadow-gold"
          >
            Enter Website
            <ArrowRight className="h-5 w-5" />
          </Button>
        </motion.div>
      </div>

      {/* Bottom tagline */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={visible ? { opacity: 1 } : {}}
        transition={{ duration: 0.6, delay: 1.0 }}
        className="absolute bottom-8 left-0 right-0 text-center"
      >
        <p className="text-white/40 text-xs font-body tracking-widest uppercase">
          Agra, Uttar Pradesh • India
        </p>
      </motion.div>
    </div>
  );
}

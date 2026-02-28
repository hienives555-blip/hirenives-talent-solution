import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useNavigate } from "@tanstack/react-router";
import { Loader2, Shield, UserCheck } from "lucide-react";
import { motion } from "motion/react";
import { useEffect } from "react";
import { Variant_admin_employer_candidate } from "../backend.d";
import Footer from "../components/Footer";
import Navbar from "../components/Navbar";
import { useInternetIdentity } from "../hooks/useInternetIdentity";
import { useCallerUserProfile } from "../hooks/useQueries";

export default function CandidateLoginPage() {
  const navigate = useNavigate();
  const { login, identity, isLoggingIn, isInitializing } =
    useInternetIdentity();
  const { data: userProfile, isLoading: profileLoading } =
    useCallerUserProfile();

  useEffect(() => {
    if (identity && userProfile) {
      if (userProfile.userType === Variant_admin_employer_candidate.candidate) {
        void navigate({ to: "/candidate/dashboard" });
      } else if (
        userProfile.userType === Variant_admin_employer_candidate.employer
      ) {
        void navigate({ to: "/employer/dashboard" });
      } else if (
        userProfile.userType === Variant_admin_employer_candidate.admin
      ) {
        void navigate({ to: "/admin" });
      }
    } else if (identity && !profileLoading && !userProfile) {
      void navigate({ to: "/candidate/register" });
    }
  }, [identity, userProfile, profileLoading, navigate]);

  const isLoading =
    isInitializing || isLoggingIn || (!!identity && profileLoading);

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 bg-secondary/30 flex items-center justify-center py-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="w-full max-w-md px-4"
        >
          <Card className="border-border shadow-navy">
            <CardContent className="p-8 text-center">
              <div className="w-16 h-16 bg-navy/10 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <UserCheck className="h-8 w-8 text-navy" />
              </div>

              <h1 className="font-display text-2xl font-bold text-navy mb-2">
                Candidate Login
              </h1>
              <p className="font-body text-muted-foreground mb-8">
                Sign in securely with Internet Identity to access your candidate
                dashboard and track your applications.
              </p>

              <Button
                size="lg"
                onClick={login}
                disabled={isLoading}
                className="w-full bg-navy text-white hover:bg-navy-dark font-body font-semibold mb-4"
              >
                {isLoading ? (
                  <Loader2 className="h-4 w-4 animate-spin mr-2" />
                ) : (
                  <Shield className="h-4 w-4 mr-2" />
                )}
                {isLoading ? "Connecting..." : "Login with Internet Identity"}
              </Button>

              <p className="font-body text-xs text-muted-foreground mb-6">
                Don&apos;t have an account?{" "}
                <button
                  type="button"
                  onClick={() => void navigate({ to: "/candidate/register" })}
                  className="text-navy font-semibold hover:text-gold transition-colors"
                >
                  Register as Candidate
                </button>
              </p>

              <div className="bg-secondary rounded-xl p-4 text-left">
                <div className="flex items-start gap-2">
                  <Shield className="h-4 w-4 text-gold shrink-0 mt-0.5" />
                  <p className="font-body text-xs text-muted-foreground">
                    Your login is secured by Internet Identity — a
                    blockchain-based authentication system. No passwords
                    required.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </main>
      <Footer />
    </div>
  );
}

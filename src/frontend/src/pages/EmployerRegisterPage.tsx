import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useNavigate } from "@tanstack/react-router";
import { Loader2, Shield } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";
import { Variant_admin_employer_candidate } from "../backend.d";
import Footer from "../components/Footer";
import Navbar from "../components/Navbar";
import { useInternetIdentity } from "../hooks/useInternetIdentity";
import { useRegisterEmployer, useSaveUserProfile } from "../hooks/useQueries";

const INDUSTRIES = [
  "BPO & KPO",
  "Finance & Accounts",
  "Corporate & Office",
  "Healthcare & Medical",
  "IT & Technical",
  "Sales & Marketing",
  "Education",
  "Startups & SMEs",
  "Manufacturing",
  "Real Estate",
  "Other",
];

export default function EmployerRegisterPage() {
  const navigate = useNavigate();
  const { login, identity, isLoggingIn, isInitializing } =
    useInternetIdentity();
  const registerMutation = useRegisterEmployer();
  const saveProfileMutation = useSaveUserProfile();

  const [form, setForm] = useState({
    companyName: "",
    industry: "",
    contactPerson: "",
    email: "",
    phone: "",
    address: "",
    website: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleField = (field: string, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!identity) {
      toast.error("Please login first");
      return;
    }
    if (
      !form.companyName ||
      !form.email ||
      !form.contactPerson ||
      !form.industry
    ) {
      toast.error("Please fill all required fields");
      return;
    }

    setIsSubmitting(true);
    try {
      await registerMutation.mutateAsync({
        companyName: form.companyName,
        industry: form.industry,
        contactPerson: form.contactPerson,
        email: form.email,
        phone: form.phone,
        address: form.address,
        website: form.website,
      });

      await saveProfileMutation.mutateAsync({
        userType: Variant_admin_employer_candidate.employer,
        name: form.companyName,
      });

      toast.success("Company registered successfully! Welcome to Hirenives.");
      void navigate({ to: "/employer/dashboard" });
    } catch (err) {
      toast.error("Registration failed. Please try again.");
      console.error(err);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!identity) {
    return (
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-1 bg-secondary/30 flex items-center justify-center py-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="w-full max-w-md px-4"
          >
            <Card className="border-border shadow-navy text-center">
              <CardContent className="p-8">
                <Shield className="h-12 w-12 text-navy mx-auto mb-4" />
                <h2 className="font-display text-2xl font-bold text-navy mb-3">
                  Login to Register
                </h2>
                <p className="font-body text-muted-foreground mb-6">
                  Please login with Internet Identity first to register your
                  company.
                </p>
                <Button
                  size="lg"
                  onClick={login}
                  disabled={isLoggingIn || isInitializing}
                  className="w-full bg-navy text-white hover:bg-navy-dark font-body"
                >
                  {(isLoggingIn || isInitializing) && (
                    <Loader2 className="h-4 w-4 animate-spin mr-2" />
                  )}
                  {isLoggingIn || isInitializing
                    ? "Connecting..."
                    : "Login with Internet Identity"}
                </Button>
              </CardContent>
            </Card>
          </motion.div>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 bg-secondary/30">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 py-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <div className="text-center mb-8">
              <h1 className="font-display text-3xl font-bold text-navy mb-2">
                Employer Registration
              </h1>
              <p className="font-body text-muted-foreground">
                Register your company to post jobs and find talent
              </p>
            </div>

            <form onSubmit={handleSubmit}>
              <Card className="border-border">
                <CardHeader>
                  <CardTitle className="font-body text-navy text-lg">
                    Company Information
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <Label className="font-body text-sm mb-1.5 block">
                        Company Name <span className="text-destructive">*</span>
                      </Label>
                      <Input
                        value={form.companyName}
                        onChange={(e) =>
                          handleField("companyName", e.target.value)
                        }
                        placeholder="TechCorp Solutions"
                        required
                        className="font-body"
                      />
                    </div>
                    <div>
                      <Label className="font-body text-sm mb-1.5 block">
                        Industry <span className="text-destructive">*</span>
                      </Label>
                      <Select
                        value={form.industry}
                        onValueChange={(v) => handleField("industry", v)}
                      >
                        <SelectTrigger className="font-body">
                          <SelectValue placeholder="Select industry" />
                        </SelectTrigger>
                        <SelectContent>
                          {INDUSTRIES.map((ind) => (
                            <SelectItem
                              key={ind}
                              value={ind}
                              className="font-body"
                            >
                              {ind}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <Label className="font-body text-sm mb-1.5 block">
                        Contact Person{" "}
                        <span className="text-destructive">*</span>
                      </Label>
                      <Input
                        value={form.contactPerson}
                        onChange={(e) =>
                          handleField("contactPerson", e.target.value)
                        }
                        placeholder="Priya Sharma"
                        required
                        className="font-body"
                      />
                    </div>
                    <div>
                      <Label className="font-body text-sm mb-1.5 block">
                        Email <span className="text-destructive">*</span>
                      </Label>
                      <Input
                        type="email"
                        value={form.email}
                        onChange={(e) => handleField("email", e.target.value)}
                        placeholder="hr@company.com"
                        required
                        className="font-body"
                      />
                    </div>
                    <div>
                      <Label className="font-body text-sm mb-1.5 block">
                        Phone
                      </Label>
                      <Input
                        type="tel"
                        value={form.phone}
                        onChange={(e) => handleField("phone", e.target.value)}
                        placeholder="+91 9999999999"
                        className="font-body"
                      />
                    </div>
                    <div>
                      <Label className="font-body text-sm mb-1.5 block">
                        Company Website
                      </Label>
                      <Input
                        type="url"
                        value={form.website}
                        onChange={(e) => handleField("website", e.target.value)}
                        placeholder="https://company.com"
                        className="font-body"
                      />
                    </div>
                  </div>
                  <div>
                    <Label className="font-body text-sm mb-1.5 block">
                      Company Address
                    </Label>
                    <Input
                      value={form.address}
                      onChange={(e) => handleField("address", e.target.value)}
                      placeholder="123, Business Park, Mumbai, Maharashtra"
                      className="font-body"
                    />
                  </div>
                </CardContent>
              </Card>

              <Button
                type="submit"
                size="lg"
                disabled={isSubmitting}
                className="w-full mt-6 bg-navy text-white hover:bg-navy-dark font-body font-semibold"
              >
                {isSubmitting && (
                  <Loader2 className="h-4 w-4 animate-spin mr-2" />
                )}
                {isSubmitting ? "Registering..." : "Register Company"}
              </Button>
            </form>
          </motion.div>
        </div>
      </main>
      <Footer />
    </div>
  );
}

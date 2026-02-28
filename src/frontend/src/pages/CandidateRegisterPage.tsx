import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useNavigate } from "@tanstack/react-router";
import { Loader2, Plus, Shield, Upload, X } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";
import { ExternalBlob } from "../backend";
import { Variant_admin_employer_candidate } from "../backend.d";
import Footer from "../components/Footer";
import Navbar from "../components/Navbar";
import { useInternetIdentity } from "../hooks/useInternetIdentity";
import { useRegisterCandidate, useSaveUserProfile } from "../hooks/useQueries";

export default function CandidateRegisterPage() {
  const navigate = useNavigate();
  const { login, identity, isLoggingIn, isInitializing } =
    useInternetIdentity();
  const registerMutation = useRegisterCandidate();
  const saveProfileMutation = useSaveUserProfile();

  const [form, setForm] = useState({
    fullName: "",
    email: "",
    phone: "",
    location: "",
    experience: "",
    currentSalary: "",
    expectedSalary: "",
  });
  const [skills, setSkills] = useState<string[]>([]);
  const [skillInput, setSkillInput] = useState("");
  const [resumeFile, setResumeFile] = useState<File | null>(null);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const isLoggedIn = !!identity;

  const handleField = (field: string, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const addSkill = () => {
    const s = skillInput.trim();
    if (s && !skills.includes(s)) {
      setSkills((prev) => [...prev, s]);
      setSkillInput("");
    }
  };

  const addSkillsFromComma = (value: string) => {
    setSkillInput(value);
    if (value.endsWith(",")) {
      const s = value.slice(0, -1).trim();
      if (s && !skills.includes(s)) {
        setSkills((prev) => [...prev, s]);
        setSkillInput("");
      }
    }
  };

  const removeSkill = (skill: string) => {
    setSkills((prev) => prev.filter((s) => s !== skill));
  };

  const handleResumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (
        ![
          "application/pdf",
          "application/msword",
          "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
        ].includes(file.type)
      ) {
        toast.error("Please upload PDF or DOC/DOCX file");
        return;
      }
      if (file.size > 5 * 1024 * 1024) {
        toast.error("File size must be under 5MB");
        return;
      }
      setResumeFile(file);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!identity) {
      toast.error("Please login first");
      return;
    }
    if (!form.fullName || !form.email || !form.phone) {
      toast.error("Please fill all required fields");
      return;
    }
    if (!resumeFile) {
      toast.error("Please upload your resume");
      return;
    }

    setIsSubmitting(true);
    try {
      const bytes = new Uint8Array(await resumeFile.arrayBuffer());
      let blob = ExternalBlob.fromBytes(bytes);
      blob = blob.withUploadProgress((pct) =>
        setUploadProgress(Math.round(pct)),
      );

      await registerMutation.mutateAsync({
        fullName: form.fullName,
        email: form.email,
        phone: form.phone,
        location: form.location,
        experience: BigInt(form.experience || "0"),
        currentSalary: BigInt(form.currentSalary || "0"),
        expectedSalary: BigInt(form.expectedSalary || "0"),
        skills,
        resumeBlobId: blob,
      });

      await saveProfileMutation.mutateAsync({
        userType: Variant_admin_employer_candidate.candidate,
        name: form.fullName,
      });

      toast.success("Registration successful! Welcome to Hirenives.");
      void navigate({ to: "/candidate/dashboard" });
    } catch (err) {
      toast.error("Registration failed. Please try again.");
      console.error(err);
    } finally {
      setIsSubmitting(false);
      setUploadProgress(0);
    }
  };

  if (!isLoggedIn) {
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
                  Please login with Internet Identity first to create your
                  candidate profile.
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
                Candidate Registration
              </h1>
              <p className="font-body text-muted-foreground">
                Create your profile to apply for jobs
              </p>
            </div>

            <form onSubmit={handleSubmit}>
              <Card className="border-border">
                <CardHeader>
                  <CardTitle className="font-body text-navy text-lg">
                    Personal Information
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <Label className="font-body text-sm mb-1.5 block">
                        Full Name <span className="text-destructive">*</span>
                      </Label>
                      <Input
                        value={form.fullName}
                        onChange={(e) =>
                          handleField("fullName", e.target.value)
                        }
                        placeholder="Rahul Sharma"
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
                        placeholder="rahul@example.com"
                        required
                        className="font-body"
                      />
                    </div>
                    <div>
                      <Label className="font-body text-sm mb-1.5 block">
                        Phone <span className="text-destructive">*</span>
                      </Label>
                      <Input
                        type="tel"
                        value={form.phone}
                        onChange={(e) => handleField("phone", e.target.value)}
                        placeholder="+91 9999999999"
                        required
                        className="font-body"
                      />
                    </div>
                    <div>
                      <Label className="font-body text-sm mb-1.5 block">
                        Current Location{" "}
                        <span className="text-destructive">*</span>
                      </Label>
                      <Input
                        value={form.location}
                        onChange={(e) =>
                          handleField("location", e.target.value)
                        }
                        placeholder="Delhi, India"
                        required
                        className="font-body"
                      />
                    </div>
                    <div>
                      <Label className="font-body text-sm mb-1.5 block">
                        Experience (Years)
                      </Label>
                      <Input
                        type="number"
                        value={form.experience}
                        onChange={(e) =>
                          handleField("experience", e.target.value)
                        }
                        placeholder="2"
                        min="0"
                        className="font-body"
                      />
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-border mt-4">
                <CardHeader>
                  <CardTitle className="font-body text-navy text-lg">
                    Salary Information
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <Label className="font-body text-sm mb-1.5 block">
                        Current Salary (₹/month)
                      </Label>
                      <Input
                        type="number"
                        value={form.currentSalary}
                        onChange={(e) =>
                          handleField("currentSalary", e.target.value)
                        }
                        placeholder="30000"
                        min="0"
                        className="font-body"
                      />
                    </div>
                    <div>
                      <Label className="font-body text-sm mb-1.5 block">
                        Expected Salary (₹/month)
                      </Label>
                      <Input
                        type="number"
                        value={form.expectedSalary}
                        onChange={(e) =>
                          handleField("expectedSalary", e.target.value)
                        }
                        placeholder="45000"
                        min="0"
                        className="font-body"
                      />
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-border mt-4">
                <CardHeader>
                  <CardTitle className="font-body text-navy text-lg">
                    Skills
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex gap-2 mb-3">
                    <Input
                      value={skillInput}
                      onChange={(e) => addSkillsFromComma(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter") {
                          e.preventDefault();
                          addSkill();
                        }
                      }}
                      placeholder="Type skill and press Enter or comma"
                      className="font-body"
                    />
                    <Button
                      type="button"
                      onClick={addSkill}
                      variant="outline"
                      className="shrink-0"
                    >
                      <Plus className="h-4 w-4" />
                    </Button>
                  </div>
                  {skills.length > 0 && (
                    <div className="flex flex-wrap gap-2">
                      {skills.map((skill) => (
                        <span
                          key={skill}
                          className="inline-flex items-center gap-1.5 bg-navy/10 text-navy text-sm font-body px-3 py-1 rounded-full"
                        >
                          {skill}
                          <button
                            type="button"
                            onClick={() => removeSkill(skill)}
                            className="hover:text-destructive transition-colors"
                          >
                            <X className="h-3 w-3" />
                          </button>
                        </span>
                      ))}
                    </div>
                  )}
                </CardContent>
              </Card>

              <Card className="border-border mt-4">
                <CardHeader>
                  <CardTitle className="font-body text-navy text-lg">
                    Resume Upload
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <Label
                    htmlFor="resume"
                    className={`flex flex-col items-center justify-center border-2 border-dashed rounded-xl p-8 cursor-pointer transition-colors ${
                      resumeFile
                        ? "border-gold bg-gold/5"
                        : "border-border hover:border-navy"
                    }`}
                  >
                    <Upload
                      className={`h-8 w-8 mb-3 ${resumeFile ? "text-gold" : "text-muted-foreground"}`}
                    />
                    {resumeFile ? (
                      <div className="text-center">
                        <p className="font-body font-medium text-navy">
                          {resumeFile.name}
                        </p>
                        <p className="font-body text-xs text-muted-foreground mt-1">
                          {(resumeFile.size / 1024).toFixed(0)} KB
                        </p>
                      </div>
                    ) : (
                      <div className="text-center">
                        <p className="font-body font-medium text-navy mb-1">
                          Click to upload resume
                        </p>
                        <p className="font-body text-xs text-muted-foreground">
                          PDF or DOC/DOCX, max 5MB
                        </p>
                      </div>
                    )}
                    <input
                      id="resume"
                      type="file"
                      accept=".pdf,.doc,.docx"
                      className="hidden"
                      onChange={handleResumeChange}
                    />
                  </Label>
                  {uploadProgress > 0 && uploadProgress < 100 && (
                    <div className="mt-3">
                      <div className="h-1.5 bg-secondary rounded-full overflow-hidden">
                        <div
                          className="h-full bg-gold transition-all duration-300"
                          style={{ width: `${uploadProgress}%` }}
                        />
                      </div>
                      <p className="font-body text-xs text-muted-foreground mt-1 text-center">
                        {uploadProgress}% uploaded
                      </p>
                    </div>
                  )}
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
                {isSubmitting
                  ? "Creating Profile..."
                  : "Create Candidate Profile"}
              </Button>
            </form>
          </motion.div>
        </div>
      </main>
      <Footer />
    </div>
  );
}

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Skeleton } from "@/components/ui/skeleton";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useNavigate } from "@tanstack/react-router";
import {
  Briefcase,
  Download,
  Edit3,
  Loader2,
  Plus,
  User,
  X,
} from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";
import { ExternalBlob } from "../backend";
import { ApplicationStatus } from "../backend.d";
import Footer from "../components/Footer";
import Navbar from "../components/Navbar";
import { useInternetIdentity } from "../hooks/useInternetIdentity";
import {
  useAllApprovedJobs,
  useCandidateProfile,
  useMyApplications,
  useUpdateCandidateProfile,
} from "../hooks/useQueries";

const STATUS_CONFIG: Record<
  ApplicationStatus,
  { label: string; className: string }
> = {
  [ApplicationStatus.underReview]: {
    label: "Under Review",
    className: "bg-yellow-100 text-yellow-700 border-yellow-200",
  },
  [ApplicationStatus.shortlisted]: {
    label: "Shortlisted",
    className: "bg-blue-100 text-blue-700 border-blue-200",
  },
  [ApplicationStatus.interviewScheduled]: {
    label: "Interview Scheduled",
    className: "bg-purple-100 text-purple-700 border-purple-200",
  },
  [ApplicationStatus.selected]: {
    label: "Selected",
    className: "bg-green-100 text-green-700 border-green-200",
  },
  [ApplicationStatus.rejected]: {
    label: "Rejected",
    className: "bg-red-100 text-red-700 border-red-200",
  },
};

export default function CandidateDashboardPage() {
  const navigate = useNavigate();
  const { identity } = useInternetIdentity();
  const { data: profile, isLoading: profileLoading } = useCandidateProfile();
  const { data: applications, isLoading: appsLoading } = useMyApplications();
  const { data: allJobs } = useAllApprovedJobs();
  const updateMutation = useUpdateCandidateProfile();

  const [editOpen, setEditOpen] = useState(false);
  const [editForm, setEditForm] = useState({
    fullName: "",
    email: "",
    phone: "",
    location: "",
    experience: "",
    currentSalary: "",
    expectedSalary: "",
  });
  const [editSkills, setEditSkills] = useState<string[]>([]);
  const [skillInput, setSkillInput] = useState("");
  const [resumeFile, setResumeFile] = useState<File | null>(null);
  const [isSaving, setIsSaving] = useState(false);

  const handleOpenEdit = () => {
    if (!profile) return;
    setEditForm({
      fullName: profile.fullName,
      email: profile.email,
      phone: profile.phone,
      location: profile.location,
      experience: profile.experience.toString(),
      currentSalary: profile.currentSalary.toString(),
      expectedSalary: profile.expectedSalary.toString(),
    });
    setEditSkills([...profile.skills]);
    setEditOpen(true);
  };

  const addSkill = () => {
    const s = skillInput.trim();
    if (s && !editSkills.includes(s)) {
      setEditSkills((prev) => [...prev, s]);
      setSkillInput("");
    }
  };

  const handleSave = async () => {
    if (!profile) return;
    setIsSaving(true);
    try {
      let resumeBlob = profile.resumeBlobId;
      if (resumeFile) {
        const bytes = new Uint8Array(await resumeFile.arrayBuffer());
        resumeBlob = ExternalBlob.fromBytes(bytes);
      }
      await updateMutation.mutateAsync({
        fullName: editForm.fullName,
        email: editForm.email,
        phone: editForm.phone,
        location: editForm.location,
        experience: BigInt(editForm.experience || "0"),
        currentSalary: BigInt(editForm.currentSalary || "0"),
        expectedSalary: BigInt(editForm.expectedSalary || "0"),
        skills: editSkills,
        resumeBlobId: resumeBlob,
      });
      toast.success("Profile updated successfully");
      setEditOpen(false);
    } catch {
      toast.error("Failed to update profile");
    } finally {
      setIsSaving(false);
    }
  };

  if (!identity) {
    return (
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <p className="font-body text-muted-foreground mb-4">
              Please login to access your dashboard
            </p>
            <Button
              onClick={() => void navigate({ to: "/candidate/login" })}
              className="bg-navy text-white font-body"
            >
              Login
            </Button>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  const getJobTitle = (jobId: bigint) => {
    return (
      allJobs?.find((j) => j.id === jobId)?.title ?? `Job #${jobId.toString()}`
    );
  };

  const formatDate = (time: bigint) => {
    return new Date(Number(time) / 1_000_000).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 bg-secondary/30">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            {/* Header */}
            <div className="flex items-center justify-between mb-8">
              <div>
                <h1 className="font-display text-2xl sm:text-3xl font-bold text-navy">
                  {profileLoading
                    ? "Loading..."
                    : `Welcome, ${profile?.fullName ?? "Candidate"}`}
                </h1>
                <p className="font-body text-muted-foreground">
                  Manage your profile and applications
                </p>
              </div>
            </div>

            <Tabs defaultValue="profile">
              <TabsList className="mb-6 font-body">
                <TabsTrigger value="profile" className="gap-1.5">
                  <User className="h-4 w-4" /> My Profile
                </TabsTrigger>
                <TabsTrigger value="applications" className="gap-1.5">
                  <Briefcase className="h-4 w-4" /> Applied Jobs
                </TabsTrigger>
              </TabsList>

              {/* Profile Tab */}
              <TabsContent value="profile">
                {profileLoading ? (
                  <Card>
                    <CardContent className="p-6 space-y-3">
                      {[1, 2, 3, 4].map((i) => (
                        <Skeleton key={i} className="h-6 w-full" />
                      ))}
                    </CardContent>
                  </Card>
                ) : !profile ? (
                  <Card>
                    <CardContent className="p-8 text-center">
                      <p className="font-body text-muted-foreground mb-4">
                        No profile found
                      </p>
                      <Button
                        onClick={() =>
                          void navigate({ to: "/candidate/register" })
                        }
                        className="bg-navy text-white font-body"
                      >
                        Complete Registration
                      </Button>
                    </CardContent>
                  </Card>
                ) : (
                  <Card className="border-border">
                    <CardHeader className="flex flex-row items-center justify-between">
                      <CardTitle className="font-body text-navy">
                        Profile Details
                      </CardTitle>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={handleOpenEdit}
                        className="gap-1.5 font-body border-navy text-navy"
                      >
                        <Edit3 className="h-3.5 w-3.5" /> Edit Profile
                      </Button>
                    </CardHeader>
                    <CardContent>
                      <div className="grid sm:grid-cols-2 gap-6">
                        {[
                          { label: "Full Name", value: profile.fullName },
                          { label: "Email", value: profile.email },
                          { label: "Phone", value: profile.phone },
                          { label: "Location", value: profile.location },
                          {
                            label: "Experience",
                            value: `${Number(profile.experience)} year${Number(profile.experience) !== 1 ? "s" : ""}`,
                          },
                          {
                            label: "Current Salary",
                            value: `₹${Number(profile.currentSalary).toLocaleString("en-IN")}/month`,
                          },
                          {
                            label: "Expected Salary",
                            value: `₹${Number(profile.expectedSalary).toLocaleString("en-IN")}/month`,
                          },
                        ].map(({ label, value }) => (
                          <div key={label}>
                            <p className="font-body text-xs text-muted-foreground uppercase tracking-wider mb-1">
                              {label}
                            </p>
                            <p className="font-body font-medium text-navy">
                              {value}
                            </p>
                          </div>
                        ))}
                      </div>

                      {profile.skills.length > 0 && (
                        <div className="mt-6">
                          <p className="font-body text-xs text-muted-foreground uppercase tracking-wider mb-2">
                            Skills
                          </p>
                          <div className="flex flex-wrap gap-2">
                            {profile.skills.map((skill) => (
                              <span
                                key={skill}
                                className="bg-navy/10 text-navy text-sm font-body px-3 py-1 rounded-full"
                              >
                                {skill}
                              </span>
                            ))}
                          </div>
                        </div>
                      )}

                      <div className="mt-6">
                        <p className="font-body text-xs text-muted-foreground uppercase tracking-wider mb-2">
                          Resume
                        </p>
                        <a
                          href={profile.resumeBlobId.getDirectURL()}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 text-navy font-body text-sm hover:text-gold transition-colors"
                        >
                          <Download className="h-4 w-4" />
                          Download Resume
                        </a>
                      </div>
                    </CardContent>
                  </Card>
                )}
              </TabsContent>

              {/* Applications Tab */}
              <TabsContent value="applications">
                {appsLoading ? (
                  <div className="space-y-3">
                    {[1, 2, 3].map((i) => (
                      <Skeleton key={i} className="h-20 w-full" />
                    ))}
                  </div>
                ) : !applications?.length ? (
                  <div className="text-center py-16 bg-white rounded-xl border border-border">
                    <Briefcase className="h-10 w-10 text-muted-foreground/30 mx-auto mb-3" />
                    <p className="font-body font-medium text-navy mb-1">
                      No Applications Yet
                    </p>
                    <p className="font-body text-sm text-muted-foreground mb-4">
                      Start applying for jobs!
                    </p>
                    <Button
                      onClick={() => void navigate({ to: "/jobs" })}
                      className="bg-navy text-white font-body"
                    >
                      Browse Jobs
                    </Button>
                  </div>
                ) : (
                  <div className="space-y-3">
                    {applications.map((app) => {
                      const status = STATUS_CONFIG[app.status];
                      return (
                        <Card
                          key={app.id.toString()}
                          className="border-border hover:border-gold transition-colors"
                        >
                          <CardContent className="p-5 flex items-center justify-between gap-4">
                            <div className="min-w-0">
                              <p className="font-body font-semibold text-navy truncate">
                                {getJobTitle(app.jobId)}
                              </p>
                              <p className="font-body text-xs text-muted-foreground mt-0.5">
                                Applied: {formatDate(app.appliedAt)}
                              </p>
                            </div>
                            <Badge
                              className={`shrink-0 text-xs border font-body ${status.className}`}
                            >
                              {status.label}
                            </Badge>
                          </CardContent>
                        </Card>
                      );
                    })}
                  </div>
                )}
              </TabsContent>
            </Tabs>
          </motion.div>
        </div>
      </main>
      <Footer />

      {/* Edit Profile Dialog */}
      <Dialog open={editOpen} onOpenChange={setEditOpen}>
        <DialogContent className="max-w-2xl max-h-[85vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="font-body text-navy">
              Edit Profile
            </DialogTitle>
          </DialogHeader>
          <div className="space-y-4 mt-2">
            <div className="grid sm:grid-cols-2 gap-4">
              {[
                { label: "Full Name", field: "fullName", type: "text" },
                { label: "Email", field: "email", type: "email" },
                { label: "Phone", field: "phone", type: "tel" },
                { label: "Location", field: "location", type: "text" },
                {
                  label: "Experience (years)",
                  field: "experience",
                  type: "number",
                },
                {
                  label: "Current Salary (₹)",
                  field: "currentSalary",
                  type: "number",
                },
                {
                  label: "Expected Salary (₹)",
                  field: "expectedSalary",
                  type: "number",
                },
              ].map(({ label, field, type }) => (
                <div key={field}>
                  <Label className="font-body text-sm mb-1.5 block">
                    {label}
                  </Label>
                  <Input
                    type={type}
                    value={editForm[field as keyof typeof editForm]}
                    onChange={(e) =>
                      setEditForm((prev) => ({
                        ...prev,
                        [field]: e.target.value,
                      }))
                    }
                    className="font-body"
                  />
                </div>
              ))}
            </div>

            <div>
              <Label className="font-body text-sm mb-1.5 block">Skills</Label>
              <div className="flex gap-2 mb-2">
                <Input
                  value={skillInput}
                  onChange={(e) => setSkillInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      e.preventDefault();
                      addSkill();
                    }
                  }}
                  placeholder="Add skill"
                  className="font-body"
                />
                <Button
                  type="button"
                  onClick={addSkill}
                  variant="outline"
                  size="sm"
                >
                  <Plus className="h-4 w-4" />
                </Button>
              </div>
              <div className="flex flex-wrap gap-2">
                {editSkills.map((s) => (
                  <span
                    key={s}
                    className="inline-flex items-center gap-1.5 bg-navy/10 text-navy text-sm font-body px-3 py-1 rounded-full"
                  >
                    {s}
                    <button
                      type="button"
                      onClick={() =>
                        setEditSkills((prev) => prev.filter((x) => x !== s))
                      }
                    >
                      <X className="h-3 w-3" />
                    </button>
                  </span>
                ))}
              </div>
            </div>

            <div>
              <Label className="font-body text-sm mb-1.5 block">
                Update Resume (optional)
              </Label>
              <Input
                type="file"
                accept=".pdf,.doc,.docx"
                onChange={(e) => setResumeFile(e.target.files?.[0] ?? null)}
                className="font-body"
              />
            </div>

            <div className="flex gap-3 pt-2">
              <Button
                onClick={handleSave}
                disabled={isSaving}
                className="flex-1 bg-navy text-white font-body"
              >
                {isSaving && <Loader2 className="h-4 w-4 animate-spin mr-2" />}
                Save Changes
              </Button>
              <Button
                variant="outline"
                onClick={() => setEditOpen(false)}
                className="font-body"
              >
                Cancel
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}

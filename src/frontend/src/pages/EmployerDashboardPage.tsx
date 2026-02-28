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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import { useNavigate } from "@tanstack/react-router";
import {
  Briefcase,
  Edit3,
  Eye,
  Loader2,
  PlusCircle,
  Trash2,
  Users,
} from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";
import {
  ApplicationStatus,
  type JobListing,
  JobStatus,
  JobType,
} from "../backend.d";
import Footer from "../components/Footer";
import Navbar from "../components/Navbar";
import { useInternetIdentity } from "../hooks/useInternetIdentity";
import {
  useDeleteJobListing,
  useEmployerJobListings,
  useJobApplicants,
  usePostJobListing,
  useUpdateApplicationStatus,
  useUpdateJobListing,
} from "../hooks/useQueries";

const JOB_STATUS_CONFIG: Record<
  JobStatus,
  { label: string; className: string }
> = {
  [JobStatus.pending]: {
    label: "Pending Approval",
    className: "bg-yellow-100 text-yellow-700 border-yellow-200",
  },
  [JobStatus.approved]: {
    label: "Approved",
    className: "bg-green-100 text-green-700 border-green-200",
  },
  [JobStatus.rejected]: {
    label: "Rejected",
    className: "bg-red-100 text-red-700 border-red-200",
  },
};

const APP_STATUS_OPTIONS = [
  { value: ApplicationStatus.underReview, label: "Under Review" },
  { value: ApplicationStatus.shortlisted, label: "Shortlisted" },
  { value: ApplicationStatus.interviewScheduled, label: "Interview Scheduled" },
  { value: ApplicationStatus.selected, label: "Selected" },
  { value: ApplicationStatus.rejected, label: "Rejected" },
];

const APP_STATUS_CONFIG: Record<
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
  "Other",
];

type JobFormData = {
  title: string;
  location: string;
  industry: string;
  jobType: JobType;
  description: string;
  salaryMin: string;
  salaryMax: string;
  experienceRequired: string;
};

const emptyForm: JobFormData = {
  title: "",
  location: "",
  industry: "",
  jobType: JobType.fullTime,
  description: "",
  salaryMin: "",
  salaryMax: "",
  experienceRequired: "0",
};

function JobForm({
  value,
  onChange,
}: {
  value: JobFormData;
  onChange: (v: JobFormData) => void;
}) {
  const set = (field: keyof JobFormData, val: string) =>
    onChange({ ...value, [field]: val });

  return (
    <div className="space-y-4">
      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <Label className="font-body text-sm mb-1.5 block">
            Job Title <span className="text-destructive">*</span>
          </Label>
          <Input
            value={value.title}
            onChange={(e) => set("title", e.target.value)}
            placeholder="e.g. Senior Accountant"
            className="font-body"
            required
          />
        </div>
        <div>
          <Label className="font-body text-sm mb-1.5 block">
            Location <span className="text-destructive">*</span>
          </Label>
          <Input
            value={value.location}
            onChange={(e) => set("location", e.target.value)}
            placeholder="e.g. Delhi, Remote"
            className="font-body"
            required
          />
        </div>
        <div>
          <Label className="font-body text-sm mb-1.5 block">
            Industry <span className="text-destructive">*</span>
          </Label>
          <Select
            value={value.industry}
            onValueChange={(v) => set("industry", v)}
          >
            <SelectTrigger className="font-body">
              <SelectValue placeholder="Select industry" />
            </SelectTrigger>
            <SelectContent>
              {INDUSTRIES.map((i) => (
                <SelectItem key={i} value={i} className="font-body">
                  {i}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div>
          <Label className="font-body text-sm mb-1.5 block">Job Type</Label>
          <Select
            value={value.jobType}
            onValueChange={(v) => set("jobType", v as JobType)}
          >
            <SelectTrigger className="font-body">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value={JobType.fullTime} className="font-body">
                Full Time
              </SelectItem>
              <SelectItem value={JobType.partTime} className="font-body">
                Part Time
              </SelectItem>
              <SelectItem value={JobType.contract} className="font-body">
                Contract
              </SelectItem>
              <SelectItem value={JobType.internship} className="font-body">
                Internship
              </SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div>
          <Label className="font-body text-sm mb-1.5 block">
            Min Salary (₹/month)
          </Label>
          <Input
            type="number"
            value={value.salaryMin}
            onChange={(e) => set("salaryMin", e.target.value)}
            placeholder="25000"
            className="font-body"
            min="0"
          />
        </div>
        <div>
          <Label className="font-body text-sm mb-1.5 block">
            Max Salary (₹/month)
          </Label>
          <Input
            type="number"
            value={value.salaryMax}
            onChange={(e) => set("salaryMax", e.target.value)}
            placeholder="50000"
            className="font-body"
            min="0"
          />
        </div>
        <div>
          <Label className="font-body text-sm mb-1.5 block">
            Experience Required (years)
          </Label>
          <Input
            type="number"
            value={value.experienceRequired}
            onChange={(e) => set("experienceRequired", e.target.value)}
            placeholder="2"
            className="font-body"
            min="0"
          />
        </div>
      </div>
      <div>
        <Label className="font-body text-sm mb-1.5 block">
          Job Description
        </Label>
        <Textarea
          value={value.description}
          onChange={(e) => set("description", e.target.value)}
          placeholder="Describe the role, responsibilities, requirements..."
          className="font-body min-h-[120px]"
        />
      </div>
    </div>
  );
}

function ApplicantsView({ job }: { job: JobListing }) {
  const { data: applicants, isLoading } = useJobApplicants(job.id);
  const updateStatusMutation = useUpdateApplicationStatus();

  if (isLoading)
    return (
      <div className="space-y-3">
        {[1, 2, 3].map((i) => (
          <Skeleton key={i} className="h-16 w-full" />
        ))}
      </div>
    );
  if (!applicants?.length)
    return (
      <div className="text-center py-10 text-muted-foreground font-body">
        No applications for this job yet.
      </div>
    );

  return (
    <div className="space-y-3">
      {applicants.map((app) => (
        <div
          key={app.id.toString()}
          className="flex items-center justify-between gap-4 p-4 bg-secondary rounded-xl border border-border"
        >
          <div className="min-w-0">
            <p className="font-body text-sm font-medium text-navy truncate">
              Candidate: {app.candidateId.toString().slice(0, 20)}...
            </p>
            <p className="font-body text-xs text-muted-foreground">
              Applied:{" "}
              {new Date(Number(app.appliedAt) / 1_000_000).toLocaleDateString(
                "en-IN",
              )}
            </p>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <Badge
              className={`text-xs border font-body ${APP_STATUS_CONFIG[app.status].className}`}
            >
              {APP_STATUS_CONFIG[app.status].label}
            </Badge>
            <Select
              value={app.status}
              onValueChange={async (val) => {
                try {
                  await updateStatusMutation.mutateAsync({
                    appId: app.id,
                    status: val as ApplicationStatus,
                  });
                  toast.success("Status updated");
                } catch {
                  toast.error("Failed to update status");
                }
              }}
            >
              <SelectTrigger className="w-36 h-8 text-xs font-body">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {APP_STATUS_OPTIONS.map((opt) => (
                  <SelectItem
                    key={opt.value}
                    value={opt.value}
                    className="font-body text-xs"
                  >
                    {opt.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>
      ))}
    </div>
  );
}

export default function EmployerDashboardPage() {
  const navigate = useNavigate();
  const { identity } = useInternetIdentity();
  const { data: jobs, isLoading } = useEmployerJobListings();
  const postMutation = usePostJobListing();
  const updateMutation = useUpdateJobListing();
  const deleteMutation = useDeleteJobListing();

  const [postForm, setPostForm] = useState<JobFormData>(emptyForm);
  const [editJob, setEditJob] = useState<JobListing | null>(null);
  const [editForm, setEditForm] = useState<JobFormData>(emptyForm);
  const [selectedJob, setSelectedJob] = useState<JobListing | null>(null);
  const [isPosting, setIsPosting] = useState(false);
  const [isUpdating, setIsUpdating] = useState(false);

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
              onClick={() => void navigate({ to: "/employer/login" })}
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

  const handlePost = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!postForm.title || !postForm.location || !postForm.industry) {
      toast.error("Please fill all required fields");
      return;
    }
    setIsPosting(true);
    try {
      await postMutation.mutateAsync({
        title: postForm.title,
        location: postForm.location,
        industry: postForm.industry,
        jobType: postForm.jobType,
        description: postForm.description,
        salaryMin: BigInt(postForm.salaryMin || "0"),
        salaryMax: BigInt(postForm.salaryMax || "0"),
        experienceRequired: BigInt(postForm.experienceRequired || "0"),
      });
      toast.success("Job posted! Pending admin approval.");
      setPostForm(emptyForm);
    } catch {
      toast.error("Failed to post job");
    } finally {
      setIsPosting(false);
    }
  };

  const openEdit = (job: JobListing) => {
    setEditJob(job);
    setEditForm({
      title: job.title,
      location: job.location,
      industry: job.industry,
      jobType: job.jobType,
      description: job.description,
      salaryMin: job.salaryMin.toString(),
      salaryMax: job.salaryMax.toString(),
      experienceRequired: job.experienceRequired.toString(),
    });
  };

  const handleUpdate = async () => {
    if (!editJob) return;
    setIsUpdating(true);
    try {
      await updateMutation.mutateAsync({
        jobId: editJob.id,
        job: {
          title: editForm.title,
          location: editForm.location,
          industry: editForm.industry,
          jobType: editForm.jobType,
          description: editForm.description,
          salaryMin: BigInt(editForm.salaryMin || "0"),
          salaryMax: BigInt(editForm.salaryMax || "0"),
          experienceRequired: BigInt(editForm.experienceRequired || "0"),
        },
      });
      toast.success("Job updated successfully");
      setEditJob(null);
    } catch {
      toast.error("Failed to update job");
    } finally {
      setIsUpdating(false);
    }
  };

  const handleDelete = async (jobId: bigint) => {
    if (!confirm("Are you sure you want to delete this job?")) return;
    try {
      await deleteMutation.mutateAsync(jobId);
      toast.success("Job deleted");
    } catch {
      toast.error("Failed to delete job");
    }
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
            <div className="mb-8">
              <h1 className="font-display text-2xl sm:text-3xl font-bold text-navy">
                Employer Dashboard
              </h1>
              <p className="font-body text-muted-foreground">
                Manage your job listings and applications
              </p>
            </div>

            <Tabs defaultValue="post">
              <TabsList className="mb-6 font-body">
                <TabsTrigger value="post" className="gap-1.5">
                  <PlusCircle className="h-4 w-4" /> Post Job
                </TabsTrigger>
                <TabsTrigger value="myjobs" className="gap-1.5">
                  <Briefcase className="h-4 w-4" /> My Jobs
                </TabsTrigger>
                <TabsTrigger value="applicants" className="gap-1.5">
                  <Users className="h-4 w-4" /> Applicants
                </TabsTrigger>
              </TabsList>

              {/* Post Job */}
              <TabsContent value="post">
                <Card className="border-border">
                  <CardHeader>
                    <CardTitle className="font-body text-navy">
                      Post a New Job
                    </CardTitle>
                    <p className="font-body text-sm text-muted-foreground">
                      Jobs are reviewed before being published publicly.
                    </p>
                  </CardHeader>
                  <CardContent>
                    <form onSubmit={handlePost}>
                      <JobForm value={postForm} onChange={setPostForm} />
                      <Button
                        type="submit"
                        disabled={isPosting}
                        className="mt-6 bg-navy text-white hover:bg-navy-dark font-body"
                      >
                        {isPosting && (
                          <Loader2 className="h-4 w-4 animate-spin mr-2" />
                        )}
                        Post Job
                      </Button>
                    </form>
                  </CardContent>
                </Card>
              </TabsContent>

              {/* My Jobs */}
              <TabsContent value="myjobs">
                {isLoading ? (
                  <div className="space-y-3">
                    {[1, 2, 3].map((i) => (
                      <Skeleton key={i} className="h-20 w-full" />
                    ))}
                  </div>
                ) : !jobs?.length ? (
                  <div className="text-center py-16 bg-white rounded-xl border border-border">
                    <Briefcase className="h-10 w-10 text-muted-foreground/30 mx-auto mb-3" />
                    <p className="font-body font-medium text-navy mb-1">
                      No Jobs Posted Yet
                    </p>
                    <p className="font-body text-sm text-muted-foreground">
                      Use the Post Job tab to create your first listing.
                    </p>
                  </div>
                ) : (
                  <div className="space-y-3">
                    {jobs.map((job) => {
                      const statusCfg = JOB_STATUS_CONFIG[job.status];
                      return (
                        <Card
                          key={job.id.toString()}
                          className="border-border hover:border-gold transition-colors"
                        >
                          <CardContent className="p-5">
                            <div className="flex items-start justify-between gap-4">
                              <div className="min-w-0">
                                <div className="flex items-center gap-2 mb-1">
                                  <h3 className="font-body font-semibold text-navy truncate">
                                    {job.title}
                                  </h3>
                                  <Badge
                                    className={`shrink-0 text-xs border font-body ${statusCfg.className}`}
                                  >
                                    {statusCfg.label}
                                  </Badge>
                                </div>
                                <p className="font-body text-sm text-muted-foreground">
                                  {job.location} · {job.industry}
                                </p>
                              </div>
                              <div className="flex gap-1 shrink-0">
                                <Button
                                  variant="ghost"
                                  size="sm"
                                  onClick={() => openEdit(job)}
                                  className="text-muted-foreground hover:text-navy"
                                >
                                  <Edit3 className="h-4 w-4" />
                                </Button>
                                <Button
                                  variant="ghost"
                                  size="sm"
                                  onClick={() => handleDelete(job.id)}
                                  className="text-muted-foreground hover:text-destructive"
                                >
                                  <Trash2 className="h-4 w-4" />
                                </Button>
                              </div>
                            </div>
                          </CardContent>
                        </Card>
                      );
                    })}
                  </div>
                )}
              </TabsContent>

              {/* Applicants */}
              <TabsContent value="applicants">
                {isLoading ? (
                  <Skeleton className="h-40 w-full" />
                ) : !jobs?.length ? (
                  <div className="text-center py-16 bg-white rounded-xl border border-border">
                    <p className="font-body text-muted-foreground">
                      Post a job first to see applicants.
                    </p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    <div>
                      <Label className="font-body text-sm mb-2 block text-muted-foreground uppercase tracking-wider">
                        Select a Job to View Applicants
                      </Label>
                      <div className="flex flex-wrap gap-2">
                        {jobs.map((job) => (
                          <Button
                            key={job.id.toString()}
                            variant={
                              selectedJob?.id === job.id ? "default" : "outline"
                            }
                            size="sm"
                            onClick={() => setSelectedJob(job)}
                            className={`font-body ${selectedJob?.id === job.id ? "bg-navy text-white" : "border-border text-navy"}`}
                          >
                            <Eye className="h-3.5 w-3.5 mr-1.5" />
                            {job.title}
                          </Button>
                        ))}
                      </div>
                    </div>
                    {selectedJob && (
                      <Card className="border-border">
                        <CardHeader>
                          <CardTitle className="font-body text-navy text-base">
                            Applicants for: {selectedJob.title}
                          </CardTitle>
                        </CardHeader>
                        <CardContent>
                          <ApplicantsView job={selectedJob} />
                        </CardContent>
                      </Card>
                    )}
                  </div>
                )}
              </TabsContent>
            </Tabs>
          </motion.div>
        </div>
      </main>
      <Footer />

      {/* Edit Job Dialog */}
      <Dialog
        open={!!editJob}
        onOpenChange={(open) => !open && setEditJob(null)}
      >
        <DialogContent className="max-w-2xl max-h-[85vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="font-body text-navy">
              Edit Job Listing
            </DialogTitle>
          </DialogHeader>
          <div className="mt-4">
            <JobForm value={editForm} onChange={setEditForm} />
            <div className="flex gap-3 mt-6">
              <Button
                onClick={handleUpdate}
                disabled={isUpdating}
                className="flex-1 bg-navy text-white font-body"
              >
                {isUpdating && (
                  <Loader2 className="h-4 w-4 animate-spin mr-2" />
                )}
                Save Changes
              </Button>
              <Button
                variant="outline"
                onClick={() => setEditJob(null)}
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

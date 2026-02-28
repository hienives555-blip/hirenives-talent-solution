import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { useNavigate, useParams } from "@tanstack/react-router";
import {
  ArrowLeft,
  Briefcase,
  Clock,
  DollarSign,
  Loader2,
  MapPin,
} from "lucide-react";
import { toast } from "sonner";
import { JobType } from "../backend.d";
import Footer from "../components/Footer";
import Navbar from "../components/Navbar";
import { useInternetIdentity } from "../hooks/useInternetIdentity";
import { useApplyToJob, useJobListing } from "../hooks/useQueries";

const JOB_TYPE_LABELS: Record<JobType, string> = {
  [JobType.fullTime]: "Full Time",
  [JobType.partTime]: "Part Time",
  [JobType.contract]: "Contract",
  [JobType.internship]: "Internship",
};

const JOB_TYPE_COLORS: Record<JobType, string> = {
  [JobType.fullTime]: "bg-green-100 text-green-700 border-green-200",
  [JobType.partTime]: "bg-blue-100 text-blue-700 border-blue-200",
  [JobType.contract]: "bg-orange-100 text-orange-700 border-orange-200",
  [JobType.internship]: "bg-purple-100 text-purple-700 border-purple-200",
};

export default function JobDetailPage() {
  const { id } = useParams({ from: "/jobs/$id" });
  const navigate = useNavigate();
  const { identity } = useInternetIdentity();
  const jobId = id ? BigInt(id) : null;
  const { data: job, isLoading } = useJobListing(jobId);
  const applyMutation = useApplyToJob();

  const formatSalary = (n: bigint) => {
    const num = Number(n);
    if (num >= 100000) return `₹${(num / 100000).toFixed(1)} LPA`;
    if (num >= 1000) return `₹${(num / 1000).toFixed(0)}K/month`;
    return `₹${num}/month`;
  };

  const handleApply = async () => {
    if (!identity) {
      toast.error("Please login as a candidate to apply");
      void navigate({ to: "/candidate/login" });
      return;
    }
    if (!jobId) return;
    try {
      await applyMutation.mutateAsync(jobId);
      toast.success("Application submitted successfully!");
    } catch {
      toast.error("Failed to apply. Make sure you have a candidate profile.");
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 bg-secondary/30">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <Button
            variant="ghost"
            onClick={() => void navigate({ to: "/jobs" })}
            className="gap-2 font-body text-muted-foreground hover:text-navy mb-6"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Jobs
          </Button>

          {isLoading && (
            <Card>
              <CardContent className="p-8">
                <Skeleton className="h-8 w-2/3 mb-3" />
                <Skeleton className="h-5 w-1/3 mb-6" />
                <div className="grid grid-cols-2 gap-4 mb-6">
                  {[0, 1, 2, 3].map((i) => (
                    <Skeleton key={i} className="h-5 w-full" />
                  ))}
                </div>
                <Skeleton className="h-32 w-full" />
              </CardContent>
            </Card>
          )}

          {!isLoading && !job && (
            <div className="text-center py-20">
              <h2 className="font-display font-bold text-navy text-2xl mb-2">
                Job Not Found
              </h2>
              <p className="font-body text-muted-foreground mb-6">
                This job listing may have been removed or expired.
              </p>
              <Button
                onClick={() => void navigate({ to: "/jobs" })}
                className="bg-navy text-white font-body"
              >
                Browse All Jobs
              </Button>
            </div>
          )}

          {!isLoading && job && (
            <Card className="border-border">
              <CardContent className="p-8">
                <div className="flex flex-wrap items-start justify-between gap-4 mb-6">
                  <div>
                    <h1 className="font-display text-2xl sm:text-3xl font-bold text-navy mb-1">
                      {job.title}
                    </h1>
                    <p className="font-body text-muted-foreground">
                      {job.industry}
                    </p>
                  </div>
                  <Badge
                    className={`text-sm border font-body ${JOB_TYPE_COLORS[job.jobType]}`}
                  >
                    {JOB_TYPE_LABELS[job.jobType]}
                  </Badge>
                </div>

                <div className="grid sm:grid-cols-2 gap-4 mb-8">
                  <div className="flex items-center gap-3 p-4 bg-secondary rounded-xl">
                    <MapPin className="h-5 w-5 text-gold shrink-0" />
                    <div>
                      <div className="font-body text-xs text-muted-foreground uppercase tracking-wider mb-0.5">
                        Location
                      </div>
                      <div className="font-body font-medium text-navy">
                        {job.location}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 p-4 bg-secondary rounded-xl">
                    <DollarSign className="h-5 w-5 text-gold shrink-0" />
                    <div>
                      <div className="font-body text-xs text-muted-foreground uppercase tracking-wider mb-0.5">
                        Salary Range
                      </div>
                      <div className="font-body font-medium text-navy">
                        {formatSalary(job.salaryMin)} –{" "}
                        {formatSalary(job.salaryMax)}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 p-4 bg-secondary rounded-xl">
                    <Clock className="h-5 w-5 text-gold shrink-0" />
                    <div>
                      <div className="font-body text-xs text-muted-foreground uppercase tracking-wider mb-0.5">
                        Experience Required
                      </div>
                      <div className="font-body font-medium text-navy">
                        {Number(job.experienceRequired)} year
                        {Number(job.experienceRequired) !== 1 ? "s" : ""}+
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 p-4 bg-secondary rounded-xl">
                    <Briefcase className="h-5 w-5 text-gold shrink-0" />
                    <div>
                      <div className="font-body text-xs text-muted-foreground uppercase tracking-wider mb-0.5">
                        Job Type
                      </div>
                      <div className="font-body font-medium text-navy">
                        {JOB_TYPE_LABELS[job.jobType]}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mb-8">
                  <h2 className="font-body font-semibold text-navy mb-3">
                    Job Description
                  </h2>
                  <div className="font-body text-muted-foreground leading-relaxed whitespace-pre-wrap">
                    {job.description || "No description provided."}
                  </div>
                </div>

                <div className="flex flex-wrap gap-4">
                  <Button
                    size="lg"
                    onClick={handleApply}
                    disabled={applyMutation.isPending}
                    className="bg-navy text-white hover:bg-navy-dark font-body font-semibold px-8"
                  >
                    {applyMutation.isPending && (
                      <Loader2 className="h-4 w-4 animate-spin mr-2" />
                    )}
                    Apply Now
                  </Button>
                  <Button
                    size="lg"
                    variant="outline"
                    onClick={() => void navigate({ to: "/contact" })}
                    className="border-navy text-navy hover:bg-navy hover:text-white font-body"
                  >
                    Ask a Question
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
}

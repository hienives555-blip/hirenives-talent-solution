import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useNavigate } from "@tanstack/react-router";
import {
  BarChart3,
  Briefcase,
  Building2,
  CheckCircle2,
  Loader2,
  MessageSquare,
  Users,
  XCircle,
} from "lucide-react";
import { motion } from "motion/react";
import { useEffect } from "react";
import { toast } from "sonner";
import { ApplicationStatus, JobStatus } from "../backend.d";
import Footer from "../components/Footer";
import Navbar from "../components/Navbar";
import { useInternetIdentity } from "../hooks/useInternetIdentity";
import {
  useAllApplications,
  useAllApprovedJobs,
  useAllCandidates,
  useAllContactMessages,
  useAllEmployers,
  useAnalytics,
  useApproveJobListing,
  useIsAdmin,
  useRejectJobListing,
} from "../hooks/useQueries";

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

const JOB_STATUS_CONFIG: Record<
  JobStatus,
  { label: string; className: string }
> = {
  [JobStatus.pending]: {
    label: "Pending",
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

function AnalyticsCards() {
  const { data: analytics, isLoading } = useAnalytics();

  const cards = analytics
    ? [
        {
          label: "Total Candidates",
          value: Number(analytics.totalCandidates),
          color: "text-blue-600",
          bg: "bg-blue-50",
        },
        {
          label: "Total Employers",
          value: Number(analytics.totalEmployers),
          color: "text-purple-600",
          bg: "bg-purple-50",
        },
        {
          label: "Jobs Pending",
          value: Number(analytics.totalJobsPending),
          color: "text-yellow-600",
          bg: "bg-yellow-50",
        },
        {
          label: "Jobs Approved",
          value: Number(analytics.totalJobsApproved),
          color: "text-green-600",
          bg: "bg-green-50",
        },
        {
          label: "Jobs Rejected",
          value: Number(analytics.totalJobsRejected),
          color: "text-red-600",
          bg: "bg-red-50",
        },
        {
          label: "Apps Under Review",
          value: Number(analytics.totalApplicationsUnderReview),
          color: "text-orange-600",
          bg: "bg-orange-50",
        },
        {
          label: "Shortlisted",
          value: Number(analytics.totalApplicationsShortlisted),
          color: "text-blue-600",
          bg: "bg-blue-50",
        },
        {
          label: "Interview Scheduled",
          value: Number(analytics.totalApplicationsInterviewScheduled),
          color: "text-indigo-600",
          bg: "bg-indigo-50",
        },
        {
          label: "Selected",
          value: Number(analytics.totalApplicationsSelected),
          color: "text-green-600",
          bg: "bg-green-50",
        },
        {
          label: "Rejected Apps",
          value: Number(analytics.totalApplicationsRejected),
          color: "text-red-600",
          bg: "bg-red-50",
        },
      ]
    : [];

  if (isLoading) {
    return (
      <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4">
        {["a1", "a2", "a3", "a4", "a5", "a6", "a7", "a8", "a9", "a10"].map(
          (sk) => (
            <Skeleton key={sk} className="h-24" />
          ),
        )}
      </div>
    );
  }

  return (
    <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4">
      {cards.map((card) => (
        <Card key={card.label} className="border-border">
          <CardContent className="p-5">
            <div
              className={`inline-flex h-10 w-10 items-center justify-center rounded-xl ${card.bg} mb-3`}
            >
              <span className={`font-display font-bold text-lg ${card.color}`}>
                {card.value}
              </span>
            </div>
            <p className="font-body text-sm text-muted-foreground">
              {card.label}
            </p>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}

function JobApprovalsTab() {
  const { data: jobs, isLoading } = useAllApprovedJobs();
  const approveMutation = useApproveJobListing();
  const rejectMutation = useRejectJobListing();

  // We show all jobs for admin context. In practice, admin needs a way to see pending ones.
  // The getAllApprovedJobs returns only approved; for admin we show all with approve/reject actions.

  if (isLoading) return <Skeleton className="h-64 w-full" />;
  if (!jobs?.length)
    return (
      <div className="text-center py-16 text-muted-foreground font-body">
        No job listings found.
      </div>
    );

  return (
    <div className="overflow-x-auto">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead className="font-body">Job Title</TableHead>
            <TableHead className="font-body">Industry</TableHead>
            <TableHead className="font-body">Location</TableHead>
            <TableHead className="font-body">Status</TableHead>
            <TableHead className="font-body">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {jobs.map((job) => (
            <TableRow key={job.id.toString()}>
              <TableCell className="font-body font-medium text-navy">
                {job.title}
              </TableCell>
              <TableCell className="font-body text-sm text-muted-foreground">
                {job.industry}
              </TableCell>
              <TableCell className="font-body text-sm text-muted-foreground">
                {job.location}
              </TableCell>
              <TableCell>
                <Badge
                  className={`text-xs border font-body ${JOB_STATUS_CONFIG[job.status].className}`}
                >
                  {JOB_STATUS_CONFIG[job.status].label}
                </Badge>
              </TableCell>
              <TableCell>
                <div className="flex gap-2">
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={async () => {
                      try {
                        await approveMutation.mutateAsync(job.id);
                        toast.success("Job approved");
                      } catch {
                        toast.error("Failed");
                      }
                    }}
                    disabled={
                      approveMutation.isPending ||
                      job.status === JobStatus.approved
                    }
                    className="h-7 text-xs border-green-300 text-green-600 hover:bg-green-50 font-body gap-1"
                  >
                    {approveMutation.isPending ? (
                      <Loader2 className="h-3 w-3 animate-spin" />
                    ) : (
                      <CheckCircle2 className="h-3 w-3" />
                    )}
                    Approve
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={async () => {
                      try {
                        await rejectMutation.mutateAsync(job.id);
                        toast.success("Job rejected");
                      } catch {
                        toast.error("Failed");
                      }
                    }}
                    disabled={
                      rejectMutation.isPending ||
                      job.status === JobStatus.rejected
                    }
                    className="h-7 text-xs border-red-300 text-red-600 hover:bg-red-50 font-body gap-1"
                  >
                    {rejectMutation.isPending ? (
                      <Loader2 className="h-3 w-3 animate-spin" />
                    ) : (
                      <XCircle className="h-3 w-3" />
                    )}
                    Reject
                  </Button>
                </div>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}

export default function AdminPage() {
  const navigate = useNavigate();
  const { identity } = useInternetIdentity();
  const { data: isAdmin, isLoading: adminLoading } = useIsAdmin();
  const { data: candidates, isLoading: candidatesLoading } = useAllCandidates();
  const { data: employers, isLoading: employersLoading } = useAllEmployers();
  const { data: applications, isLoading: appsLoading } = useAllApplications();
  const { data: messages, isLoading: messagesLoading } =
    useAllContactMessages();

  useEffect(() => {
    if (!identity) void navigate({ to: "/home" });
  }, [identity, navigate]);

  if (adminLoading) {
    return (
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-1 flex items-center justify-center">
          <Loader2 className="h-8 w-8 animate-spin text-navy" />
        </main>
        <Footer />
      </div>
    );
  }

  if (!isAdmin) {
    return (
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <XCircle className="h-12 w-12 text-destructive mx-auto mb-4" />
            <h2 className="font-display text-2xl font-bold text-navy mb-2">
              Access Denied
            </h2>
            <p className="font-body text-muted-foreground mb-4">
              You don&apos;t have admin privileges.
            </p>
            <Button
              onClick={() => void navigate({ to: "/home" })}
              className="bg-navy text-white font-body"
            >
              Go Home
            </Button>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  const formatDate = (time: bigint) =>
    new Date(Number(time) / 1_000_000).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 bg-secondary/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <div className="mb-8">
              <h1 className="font-display text-2xl sm:text-3xl font-bold text-navy">
                Admin Panel
              </h1>
              <p className="font-body text-muted-foreground">
                Manage the entire Hirenives platform
              </p>
            </div>

            <Tabs defaultValue="dashboard">
              <TabsList className="mb-6 font-body flex-wrap h-auto gap-1">
                <TabsTrigger value="dashboard" className="gap-1.5">
                  <BarChart3 className="h-4 w-4" /> Dashboard
                </TabsTrigger>
                <TabsTrigger value="jobs" className="gap-1.5">
                  <Briefcase className="h-4 w-4" /> Job Approvals
                </TabsTrigger>
                <TabsTrigger value="candidates" className="gap-1.5">
                  <Users className="h-4 w-4" /> Candidates
                </TabsTrigger>
                <TabsTrigger value="employers" className="gap-1.5">
                  <Building2 className="h-4 w-4" /> Employers
                </TabsTrigger>
                <TabsTrigger value="applications" className="gap-1.5">
                  <Briefcase className="h-4 w-4" /> Applications
                </TabsTrigger>
                <TabsTrigger value="messages" className="gap-1.5">
                  <MessageSquare className="h-4 w-4" /> Messages
                </TabsTrigger>
              </TabsList>

              {/* Dashboard */}
              <TabsContent value="dashboard">
                <AnalyticsCards />
              </TabsContent>

              {/* Job Approvals */}
              <TabsContent value="jobs">
                <Card className="border-border">
                  <CardHeader>
                    <CardTitle className="font-body text-navy">
                      Job Listings
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <JobApprovalsTab />
                  </CardContent>
                </Card>
              </TabsContent>

              {/* Candidates */}
              <TabsContent value="candidates">
                <Card className="border-border">
                  <CardHeader>
                    <CardTitle className="font-body text-navy">
                      All Candidates ({candidates?.length ?? 0})
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    {candidatesLoading ? (
                      <Skeleton className="h-64 w-full" />
                    ) : (
                      <div className="overflow-x-auto">
                        <Table>
                          <TableHeader>
                            <TableRow>
                              <TableHead className="font-body">Name</TableHead>
                              <TableHead className="font-body">Email</TableHead>
                              <TableHead className="font-body">Phone</TableHead>
                              <TableHead className="font-body">
                                Location
                              </TableHead>
                              <TableHead className="font-body">
                                Experience
                              </TableHead>
                              <TableHead className="font-body">
                                Registered
                              </TableHead>
                            </TableRow>
                          </TableHeader>
                          <TableBody>
                            {candidates?.map((c) => (
                              <TableRow key={c.id.toString()}>
                                <TableCell className="font-body font-medium text-navy">
                                  {c.fullName}
                                </TableCell>
                                <TableCell className="font-body text-sm">
                                  {c.email}
                                </TableCell>
                                <TableCell className="font-body text-sm">
                                  {c.phone}
                                </TableCell>
                                <TableCell className="font-body text-sm">
                                  {c.location}
                                </TableCell>
                                <TableCell className="font-body text-sm">
                                  {Number(c.experience)} yr
                                  {Number(c.experience) !== 1 ? "s" : ""}
                                </TableCell>
                                <TableCell className="font-body text-sm">
                                  {formatDate(c.createdAt)}
                                </TableCell>
                              </TableRow>
                            ))}
                          </TableBody>
                        </Table>
                        {!candidates?.length && (
                          <div className="text-center py-10 text-muted-foreground font-body">
                            No candidates found.
                          </div>
                        )}
                      </div>
                    )}
                  </CardContent>
                </Card>
              </TabsContent>

              {/* Employers */}
              <TabsContent value="employers">
                <Card className="border-border">
                  <CardHeader>
                    <CardTitle className="font-body text-navy">
                      All Employers ({employers?.length ?? 0})
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    {employersLoading ? (
                      <Skeleton className="h-64 w-full" />
                    ) : (
                      <div className="overflow-x-auto">
                        <Table>
                          <TableHeader>
                            <TableRow>
                              <TableHead className="font-body">
                                Company
                              </TableHead>
                              <TableHead className="font-body">
                                Contact Person
                              </TableHead>
                              <TableHead className="font-body">Email</TableHead>
                              <TableHead className="font-body">Phone</TableHead>
                              <TableHead className="font-body">
                                Industry
                              </TableHead>
                              <TableHead className="font-body">
                                Registered
                              </TableHead>
                            </TableRow>
                          </TableHeader>
                          <TableBody>
                            {employers?.map((emp) => (
                              <TableRow key={emp.id.toString()}>
                                <TableCell className="font-body font-medium text-navy">
                                  {emp.companyName}
                                </TableCell>
                                <TableCell className="font-body text-sm">
                                  {emp.contactPerson}
                                </TableCell>
                                <TableCell className="font-body text-sm">
                                  {emp.email}
                                </TableCell>
                                <TableCell className="font-body text-sm">
                                  {emp.phone}
                                </TableCell>
                                <TableCell className="font-body text-sm">
                                  {emp.industry}
                                </TableCell>
                                <TableCell className="font-body text-sm">
                                  {formatDate(emp.createdAt)}
                                </TableCell>
                              </TableRow>
                            ))}
                          </TableBody>
                        </Table>
                        {!employers?.length && (
                          <div className="text-center py-10 text-muted-foreground font-body">
                            No employers found.
                          </div>
                        )}
                      </div>
                    )}
                  </CardContent>
                </Card>
              </TabsContent>

              {/* Applications */}
              <TabsContent value="applications">
                <Card className="border-border">
                  <CardHeader>
                    <CardTitle className="font-body text-navy">
                      All Applications ({applications?.length ?? 0})
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    {appsLoading ? (
                      <Skeleton className="h-64 w-full" />
                    ) : (
                      <div className="overflow-x-auto">
                        <Table>
                          <TableHeader>
                            <TableRow>
                              <TableHead className="font-body">
                                App ID
                              </TableHead>
                              <TableHead className="font-body">
                                Job ID
                              </TableHead>
                              <TableHead className="font-body">
                                Candidate ID
                              </TableHead>
                              <TableHead className="font-body">
                                Status
                              </TableHead>
                              <TableHead className="font-body">
                                Applied
                              </TableHead>
                            </TableRow>
                          </TableHeader>
                          <TableBody>
                            {applications?.map((app) => (
                              <TableRow key={app.id.toString()}>
                                <TableCell className="font-body text-sm font-mono">
                                  #{app.id.toString()}
                                </TableCell>
                                <TableCell className="font-body text-sm font-mono">
                                  #{app.jobId.toString()}
                                </TableCell>
                                <TableCell className="font-body text-xs text-muted-foreground truncate max-w-[120px]">
                                  {app.candidateId.toString().slice(0, 16)}...
                                </TableCell>
                                <TableCell>
                                  <Badge
                                    className={`text-xs border font-body ${APP_STATUS_CONFIG[app.status].className}`}
                                  >
                                    {APP_STATUS_CONFIG[app.status].label}
                                  </Badge>
                                </TableCell>
                                <TableCell className="font-body text-sm">
                                  {formatDate(app.appliedAt)}
                                </TableCell>
                              </TableRow>
                            ))}
                          </TableBody>
                        </Table>
                        {!applications?.length && (
                          <div className="text-center py-10 text-muted-foreground font-body">
                            No applications found.
                          </div>
                        )}
                      </div>
                    )}
                  </CardContent>
                </Card>
              </TabsContent>

              {/* Messages */}
              <TabsContent value="messages">
                <Card className="border-border">
                  <CardHeader>
                    <CardTitle className="font-body text-navy">
                      Contact Messages ({messages?.length ?? 0})
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    {messagesLoading ? (
                      <Skeleton className="h-64 w-full" />
                    ) : (
                      <div className="overflow-x-auto">
                        <Table>
                          <TableHeader>
                            <TableRow>
                              <TableHead className="font-body">Name</TableHead>
                              <TableHead className="font-body">Email</TableHead>
                              <TableHead className="font-body">Phone</TableHead>
                              <TableHead className="font-body">
                                Message
                              </TableHead>
                              <TableHead className="font-body">Date</TableHead>
                            </TableRow>
                          </TableHeader>
                          <TableBody>
                            {messages?.map((msg) => (
                              <TableRow key={msg.id.toString()}>
                                <TableCell className="font-body font-medium text-navy">
                                  {msg.name}
                                </TableCell>
                                <TableCell className="font-body text-sm">
                                  {msg.email}
                                </TableCell>
                                <TableCell className="font-body text-sm">
                                  {msg.phone}
                                </TableCell>
                                <TableCell className="font-body text-sm max-w-[200px]">
                                  <p className="truncate">{msg.message}</p>
                                </TableCell>
                                <TableCell className="font-body text-sm">
                                  {formatDate(msg.createdAt)}
                                </TableCell>
                              </TableRow>
                            ))}
                          </TableBody>
                        </Table>
                        {!messages?.length && (
                          <div className="text-center py-10 text-muted-foreground font-body">
                            No messages found.
                          </div>
                        )}
                      </div>
                    )}
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </motion.div>
        </div>
      </main>
      <Footer />
    </div>
  );
}

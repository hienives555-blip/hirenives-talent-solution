import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Skeleton } from "@/components/ui/skeleton";
import { useNavigate } from "@tanstack/react-router";
import {
  Briefcase,
  Clock,
  DollarSign,
  Filter,
  MapPin,
  Search,
  SlidersHorizontal,
} from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { type JobListing, JobType } from "../backend.d";
import Footer from "../components/Footer";
import Navbar from "../components/Navbar";
import { useFilteredJobs } from "../hooks/useQueries";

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

const INDUSTRIES = [
  "All Industries",
  "BPO & KPO",
  "Finance & Accounts",
  "Corporate & Office",
  "Healthcare & Medical",
  "IT & Technical",
  "Sales & Marketing",
  "Education",
  "Startups & SMEs",
];

function JobCard({ job }: { job: JobListing }) {
  const navigate = useNavigate();
  const formatSalary = (n: bigint) => {
    const num = Number(n);
    if (num >= 100000) return `₹${(num / 100000).toFixed(1)}L`;
    if (num >= 1000) return `₹${(num / 1000).toFixed(0)}K`;
    return `₹${num}`;
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      <Card className="border-border hover:border-gold hover:shadow-navy transition-all duration-300 group">
        <CardContent className="p-6">
          <div className="flex items-start justify-between gap-3 mb-3">
            <div className="flex-1 min-w-0">
              <h3 className="font-body font-bold text-navy text-lg leading-snug truncate group-hover:text-gold transition-colors">
                {job.title}
              </h3>
              <p className="font-body text-sm text-muted-foreground mt-0.5 truncate">
                {job.industry}
              </p>
            </div>
            <Badge
              className={`shrink-0 text-xs border font-body ${JOB_TYPE_COLORS[job.jobType]}`}
            >
              {JOB_TYPE_LABELS[job.jobType]}
            </Badge>
          </div>

          <div className="grid grid-cols-2 gap-2 mb-4">
            <div className="flex items-center gap-1.5 text-muted-foreground">
              <MapPin className="h-3.5 w-3.5 text-gold shrink-0" />
              <span className="font-body text-sm truncate">{job.location}</span>
            </div>
            <div className="flex items-center gap-1.5 text-muted-foreground">
              <DollarSign className="h-3.5 w-3.5 text-gold shrink-0" />
              <span className="font-body text-sm">
                {formatSalary(job.salaryMin)} – {formatSalary(job.salaryMax)}
              </span>
            </div>
            <div className="flex items-center gap-1.5 text-muted-foreground">
              <Clock className="h-3.5 w-3.5 text-gold shrink-0" />
              <span className="font-body text-sm">
                {Number(job.experienceRequired)} yr
                {Number(job.experienceRequired) !== 1 ? "s" : ""}+ exp
              </span>
            </div>
            <div className="flex items-center gap-1.5 text-muted-foreground">
              <Briefcase className="h-3.5 w-3.5 text-gold shrink-0" />
              <span className="font-body text-sm truncate">{job.industry}</span>
            </div>
          </div>

          {job.description && (
            <p className="font-body text-xs text-muted-foreground line-clamp-2 mb-4">
              {job.description}
            </p>
          )}

          <Button
            className="w-full bg-navy text-white hover:bg-navy-dark font-body"
            onClick={() =>
              void navigate({
                to: "/jobs/$id",
                params: { id: job.id.toString() },
              })
            }
          >
            View & Apply
          </Button>
        </CardContent>
      </Card>
    </motion.div>
  );
}

function FilterPanel({
  location,
  setLocation,
  industry,
  setIndustry,
  minExp,
  setMinExp,
  maxExp,
  setMaxExp,
  minSalary,
  setMinSalary,
  maxSalary,
  setMaxSalary,
  onApply,
  onReset,
}: {
  location: string;
  setLocation: (v: string) => void;
  industry: string;
  setIndustry: (v: string) => void;
  minExp: string;
  setMinExp: (v: string) => void;
  maxExp: string;
  setMaxExp: (v: string) => void;
  minSalary: string;
  setMinSalary: (v: string) => void;
  maxSalary: string;
  setMaxSalary: (v: string) => void;
  onApply: () => void;
  onReset: () => void;
}) {
  return (
    <div className="space-y-5">
      <div>
        <Label className="font-body text-xs text-muted-foreground uppercase tracking-wider mb-2 block">
          Location
        </Label>
        <Input
          placeholder="e.g. Delhi, Mumbai..."
          value={location}
          onChange={(e) => setLocation(e.target.value)}
          className="font-body"
        />
      </div>
      <div>
        <Label className="font-body text-xs text-muted-foreground uppercase tracking-wider mb-2 block">
          Industry
        </Label>
        <Select value={industry} onValueChange={setIndustry}>
          <SelectTrigger className="font-body">
            <SelectValue placeholder="All Industries" />
          </SelectTrigger>
          <SelectContent>
            {INDUSTRIES.map((ind) => (
              <SelectItem key={ind} value={ind} className="font-body">
                {ind}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
      <div>
        <Label className="font-body text-xs text-muted-foreground uppercase tracking-wider mb-2 block">
          Experience (years)
        </Label>
        <div className="grid grid-cols-2 gap-2">
          <Input
            type="number"
            placeholder="Min"
            value={minExp}
            onChange={(e) => setMinExp(e.target.value)}
            className="font-body"
            min="0"
          />
          <Input
            type="number"
            placeholder="Max"
            value={maxExp}
            onChange={(e) => setMaxExp(e.target.value)}
            className="font-body"
            min="0"
          />
        </div>
      </div>
      <div>
        <Label className="font-body text-xs text-muted-foreground uppercase tracking-wider mb-2 block">
          Salary Range (₹/month)
        </Label>
        <div className="grid grid-cols-2 gap-2">
          <Input
            type="number"
            placeholder="Min"
            value={minSalary}
            onChange={(e) => setMinSalary(e.target.value)}
            className="font-body"
            min="0"
          />
          <Input
            type="number"
            placeholder="Max"
            value={maxSalary}
            onChange={(e) => setMaxSalary(e.target.value)}
            className="font-body"
            min="0"
          />
        </div>
      </div>
      <div className="flex gap-2">
        <Button
          onClick={onApply}
          className="flex-1 bg-navy text-white hover:bg-navy-dark font-body"
        >
          Apply Filters
        </Button>
        <Button variant="outline" onClick={onReset} className="font-body">
          Reset
        </Button>
      </div>
    </div>
  );
}

export default function JobsPage() {
  const [search, setSearch] = useState("");
  const [location, setLocation] = useState("");
  const [industry, setIndustry] = useState("All Industries");
  const [minExp, setMinExp] = useState("");
  const [maxExp, setMaxExp] = useState("");
  const [minSalary, setMinSalary] = useState("");
  const [maxSalary, setMaxSalary] = useState("");
  const [appliedFilter, setAppliedFilter] = useState<{
    location?: string;
    industry?: string;
    minExperience?: bigint;
    maxExperience?: bigint;
    minSalary?: bigint;
    maxSalary?: bigint;
  }>({});

  const { data: jobs, isLoading } = useFilteredJobs(appliedFilter);

  const filteredJobs = (jobs ?? []).filter((j) => {
    if (!search) return true;
    return (
      j.title.toLowerCase().includes(search.toLowerCase()) ||
      j.industry.toLowerCase().includes(search.toLowerCase()) ||
      j.location.toLowerCase().includes(search.toLowerCase())
    );
  });

  const handleApplyFilters = () => {
    const filter: typeof appliedFilter = {};
    if (location) filter.location = location;
    if (industry && industry !== "All Industries") filter.industry = industry;
    if (minExp) filter.minExperience = BigInt(minExp);
    if (maxExp) filter.maxExperience = BigInt(maxExp);
    if (minSalary) filter.minSalary = BigInt(minSalary);
    if (maxSalary) filter.maxSalary = BigInt(maxSalary);
    setAppliedFilter(filter);
  };

  const handleReset = () => {
    setLocation("");
    setIndustry("All Industries");
    setMinExp("");
    setMaxExp("");
    setMinSalary("");
    setMaxSalary("");
    setAppliedFilter({});
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 bg-secondary/30">
        {/* Header */}
        <section className="gradient-navy py-14">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h1 className="font-display text-3xl sm:text-4xl font-bold text-white mb-3">
              Browse Job Openings
            </h1>
            <p className="font-body text-white/70 mb-6">
              Discover opportunities across industries in India
            </p>
            <div className="relative max-w-lg">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search by title, industry, location..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="pl-10 font-body bg-white"
              />
            </div>
          </div>
        </section>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex gap-6">
            {/* Desktop Filter Sidebar */}
            <aside className="hidden lg:block w-72 shrink-0">
              <div className="sticky top-20 bg-white rounded-xl border border-border p-6">
                <div className="flex items-center gap-2 mb-5">
                  <Filter className="h-4 w-4 text-navy" />
                  <h3 className="font-body font-semibold text-navy">
                    Filter Jobs
                  </h3>
                </div>
                <FilterPanel
                  location={location}
                  setLocation={setLocation}
                  industry={industry}
                  setIndustry={setIndustry}
                  minExp={minExp}
                  setMinExp={setMinExp}
                  maxExp={maxExp}
                  setMaxExp={setMaxExp}
                  minSalary={minSalary}
                  setMinSalary={setMinSalary}
                  maxSalary={maxSalary}
                  setMaxSalary={setMaxSalary}
                  onApply={handleApplyFilters}
                  onReset={handleReset}
                />
              </div>
            </aside>

            {/* Jobs List */}
            <div className="flex-1 min-w-0">
              {/* Mobile filter button */}
              <div className="lg:hidden mb-4">
                <Sheet>
                  <SheetTrigger asChild>
                    <Button variant="outline" className="gap-2 font-body">
                      <SlidersHorizontal className="h-4 w-4" />
                      Filters
                    </Button>
                  </SheetTrigger>
                  <SheetContent side="left" className="w-80">
                    <SheetHeader>
                      <SheetTitle className="font-body">Filter Jobs</SheetTitle>
                    </SheetHeader>
                    <div className="mt-6">
                      <FilterPanel
                        location={location}
                        setLocation={setLocation}
                        industry={industry}
                        setIndustry={setIndustry}
                        minExp={minExp}
                        setMinExp={setMinExp}
                        maxExp={maxExp}
                        setMaxExp={setMaxExp}
                        minSalary={minSalary}
                        setMinSalary={setMinSalary}
                        maxSalary={maxSalary}
                        setMaxSalary={setMaxSalary}
                        onApply={handleApplyFilters}
                        onReset={handleReset}
                      />
                    </div>
                  </SheetContent>
                </Sheet>
              </div>

              <div className="flex items-center justify-between mb-4">
                <p className="font-body text-sm text-muted-foreground">
                  {isLoading
                    ? "Loading..."
                    : `${filteredJobs.length} job${filteredJobs.length !== 1 ? "s" : ""} found`}
                </p>
              </div>

              {isLoading && (
                <div className="grid sm:grid-cols-2 gap-4">
                  {["s1", "s2", "s3", "s4", "s5", "s6"].map((sk) => (
                    <Card key={sk} className="border-border">
                      <CardContent className="p-6">
                        <Skeleton className="h-6 w-3/4 mb-2" />
                        <Skeleton className="h-4 w-1/2 mb-4" />
                        <Skeleton className="h-4 w-full mb-2" />
                        <Skeleton className="h-4 w-2/3 mb-4" />
                        <Skeleton className="h-9 w-full" />
                      </CardContent>
                    </Card>
                  ))}
                </div>
              )}

              {!isLoading && filteredJobs.length === 0 && (
                <div className="text-center py-20 bg-white rounded-xl border border-border">
                  <Briefcase className="h-12 w-12 text-muted-foreground/30 mx-auto mb-4" />
                  <h3 className="font-body font-semibold text-navy mb-2">
                    No Jobs Found
                  </h3>
                  <p className="font-body text-sm text-muted-foreground">
                    Try adjusting your filters or check back soon.
                  </p>
                </div>
              )}

              {!isLoading && filteredJobs.length > 0 && (
                <div className="grid sm:grid-cols-2 gap-4">
                  {filteredJobs.map((job) => (
                    <JobCard key={job.id.toString()} job={job} />
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}

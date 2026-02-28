import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  type Analytics,
  type Application,
  type ApplicationStatus,
  type CandidateProfile,
  type CandidateProfileInput,
  type ContactMessage,
  type ContactMessageInput,
  type EmployerProfile,
  type EmployerProfileInput,
  type JobListing,
  type JobListingFilter,
  type JobListingInput,
  JobStatus,
  type UserProfile,
  Variant_admin_employer_candidate,
} from "../backend.d";
import { useActor } from "./useActor";
import { useInternetIdentity } from "./useInternetIdentity";

// ─── User Profile ────────────────────────────────────────────────
export function useCallerUserProfile() {
  const { actor, isFetching } = useActor();
  const { identity } = useInternetIdentity();
  return useQuery<UserProfile | null>({
    queryKey: ["callerUserProfile", identity?.getPrincipal().toString()],
    queryFn: async () => {
      if (!actor) return null;
      return actor.getCallerUserProfile();
    },
    enabled: !!actor && !isFetching && !!identity,
  });
}

export function useIsAdmin() {
  const { actor, isFetching } = useActor();
  const { identity } = useInternetIdentity();
  return useQuery<boolean>({
    queryKey: ["isAdmin", identity?.getPrincipal().toString()],
    queryFn: async () => {
      if (!actor) return false;
      return actor.isCallerAdmin();
    },
    enabled: !!actor && !isFetching && !!identity,
  });
}

// ─── Jobs ────────────────────────────────────────────────────────
export function useAllApprovedJobs() {
  const { actor, isFetching } = useActor();
  return useQuery<JobListing[]>({
    queryKey: ["allApprovedJobs"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllApprovedJobs();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useFilteredJobs(filter: JobListingFilter) {
  const { actor, isFetching } = useActor();
  return useQuery<JobListing[]>({
    queryKey: ["filteredJobs", JSON.stringify(filter)],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getFilteredJobs(filter);
    },
    enabled: !!actor && !isFetching,
  });
}

export function useJobListing(jobId: bigint | null) {
  const { actor, isFetching } = useActor();
  return useQuery<JobListing | null>({
    queryKey: ["jobListing", jobId?.toString()],
    queryFn: async () => {
      if (!actor || jobId === null) return null;
      return actor.getJobListing(jobId);
    },
    enabled: !!actor && !isFetching && jobId !== null,
  });
}

export function useApplyToJob() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (jobId: bigint) => {
      if (!actor) throw new Error("Not connected");
      return actor.applyToJob(jobId);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["myApplications"] });
    },
  });
}

// ─── Candidate ───────────────────────────────────────────────────
export function useCandidateProfile() {
  const { actor, isFetching } = useActor();
  const { identity } = useInternetIdentity();
  return useQuery<CandidateProfile | null>({
    queryKey: ["candidateProfile", identity?.getPrincipal().toString()],
    queryFn: async () => {
      if (!actor) return null;
      return actor.getCandidateProfile();
    },
    enabled: !!actor && !isFetching && !!identity,
  });
}

export function useMyApplications() {
  const { actor, isFetching } = useActor();
  const { identity } = useInternetIdentity();
  return useQuery<Application[]>({
    queryKey: ["myApplications", identity?.getPrincipal().toString()],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getMyApplications();
    },
    enabled: !!actor && !isFetching && !!identity,
  });
}

export function useRegisterCandidate() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (profile: CandidateProfileInput) => {
      if (!actor) throw new Error("Not connected");
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      return actor.registerCandidate(profile as any);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["candidateProfile"] });
      queryClient.invalidateQueries({ queryKey: ["callerUserProfile"] });
    },
  });
}

export function useUpdateCandidateProfile() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (profile: CandidateProfileInput) => {
      if (!actor) throw new Error("Not connected");
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      return actor.updateCandidateProfile(profile as any);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["candidateProfile"] });
    },
  });
}

export function useSaveUserProfile() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (profile: UserProfile) => {
      if (!actor) throw new Error("Not connected");
      return actor.saveCallerUserProfile(profile);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["callerUserProfile"] });
    },
  });
}

// ─── Employer ────────────────────────────────────────────────────
export function useEmployerJobListings() {
  const { actor, isFetching } = useActor();
  const { identity } = useInternetIdentity();
  return useQuery<JobListing[]>({
    queryKey: ["employerJobListings", identity?.getPrincipal().toString()],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getEmployerJobListings();
    },
    enabled: !!actor && !isFetching && !!identity,
  });
}

export function useRegisterEmployer() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (profile: EmployerProfileInput) => {
      if (!actor) throw new Error("Not connected");
      return actor.registerEmployer(profile);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["callerUserProfile"] });
    },
  });
}

export function useUpdateEmployerProfile() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (profile: EmployerProfileInput) => {
      if (!actor) throw new Error("Not connected");
      return actor.updateEmployerProfile(profile);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["callerUserProfile"] });
    },
  });
}

export function usePostJobListing() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (job: JobListingInput) => {
      if (!actor) throw new Error("Not connected");
      return actor.postJobListing(job);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["employerJobListings"] });
    },
  });
}

export function useUpdateJobListing() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({
      jobId,
      job,
    }: { jobId: bigint; job: JobListingInput }) => {
      if (!actor) throw new Error("Not connected");
      return actor.updateJobListing(jobId, job);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["employerJobListings"] });
    },
  });
}

export function useDeleteJobListing() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (jobId: bigint) => {
      if (!actor) throw new Error("Not connected");
      return actor.deleteJobListing(jobId);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["employerJobListings"] });
    },
  });
}

export function useJobApplicants(jobId: bigint | null) {
  const { actor, isFetching } = useActor();
  return useQuery<Application[]>({
    queryKey: ["jobApplicants", jobId?.toString()],
    queryFn: async () => {
      if (!actor || jobId === null) return [];
      return actor.getJobApplicants(jobId);
    },
    enabled: !!actor && !isFetching && jobId !== null,
  });
}

export function useUpdateApplicationStatus() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({
      appId,
      status,
    }: { appId: bigint; status: ApplicationStatus }) => {
      if (!actor) throw new Error("Not connected");
      return actor.updateApplicationStatus(appId, status);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["jobApplicants"] });
    },
  });
}

// ─── Admin ───────────────────────────────────────────────────────
export function useAllCandidates() {
  const { actor, isFetching } = useActor();
  return useQuery<CandidateProfile[]>({
    queryKey: ["allCandidates"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllCandidates();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useAllEmployers() {
  const { actor, isFetching } = useActor();
  return useQuery<EmployerProfile[]>({
    queryKey: ["allEmployers"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllEmployers();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useAllApplications() {
  const { actor, isFetching } = useActor();
  return useQuery<Application[]>({
    queryKey: ["allApplications"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllApplications();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useAllContactMessages() {
  const { actor, isFetching } = useActor();
  return useQuery<ContactMessage[]>({
    queryKey: ["allContactMessages"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllContactMessages();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useAnalytics() {
  const { actor, isFetching } = useActor();
  return useQuery<Analytics | null>({
    queryKey: ["analytics"],
    queryFn: async () => {
      if (!actor) return null;
      return actor.getAnalytics();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useApproveJobListing() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (jobId: bigint) => {
      if (!actor) throw new Error("Not connected");
      return actor.approveJobListing(jobId);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["allApprovedJobs"] });
      queryClient.invalidateQueries({ queryKey: ["analytics"] });
    },
  });
}

export function useRejectJobListing() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (jobId: bigint) => {
      if (!actor) throw new Error("Not connected");
      return actor.rejectJobListing(jobId);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["allApprovedJobs"] });
      queryClient.invalidateQueries({ queryKey: ["analytics"] });
    },
  });
}

export function useAdminDeleteJobListing() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (jobId: bigint) => {
      if (!actor) throw new Error("Not connected");
      return actor.adminDeleteJobListing(jobId);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["allApprovedJobs"] });
    },
  });
}

export function useAllJobsAdmin() {
  const { actor, isFetching } = useActor();
  return useQuery<JobListing[]>({
    queryKey: ["allJobsAdmin"],
    queryFn: async () => {
      if (!actor) return [];
      // We get all approved and then fetch pending separately
      const approved = await actor.getAllApprovedJobs();
      return approved;
    },
    enabled: !!actor && !isFetching,
  });
}

// ─── Contact ─────────────────────────────────────────────────────
export function useSubmitContactMessage() {
  const { actor } = useActor();
  return useMutation({
    mutationFn: async (msg: ContactMessageInput) => {
      if (!actor) throw new Error("Not connected");
      return actor.submitContactMessage(msg);
    },
  });
}

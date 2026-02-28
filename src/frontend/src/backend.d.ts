import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export class ExternalBlob {
    getBytes(): Promise<Uint8Array<ArrayBuffer>>;
    getDirectURL(): string;
    static fromURL(url: string): ExternalBlob;
    static fromBytes(blob: Uint8Array<ArrayBuffer>): ExternalBlob;
    withUploadProgress(onProgress: (percentage: number) => void): ExternalBlob;
}
export interface UserProfile {
    userType: Variant_admin_employer_candidate;
    name: string;
}
export interface Application {
    id: bigint;
    status: ApplicationStatus;
    appliedAt: Time;
    jobId: bigint;
    lastUpdated: Time;
    candidateId: Principal;
}
export type Time = bigint;
export interface CandidateProfileInput {
    expectedSalary: bigint;
    fullName: string;
    email: string;
    experience: bigint;
    resumeBlobId: ExternalBlob;
    phone: string;
    skills: Array<string>;
    location: string;
    currentSalary: bigint;
}
export interface JobListing {
    id: bigint;
    status: JobStatus;
    title: string;
    jobType: JobType;
    createdAt: Time;
    experienceRequired: bigint;
    description: string;
    employerId: Principal;
    salaryMax: bigint;
    salaryMin: bigint;
    location: string;
    industry: string;
}
export interface ContactMessage {
    id: bigint;
    name: string;
    createdAt: Time;
    email: string;
    message: string;
    phone: string;
}
export interface ContactMessageInput {
    name: string;
    email: string;
    message: string;
    phone: string;
}
export interface Analytics {
    totalEmployers: bigint;
    totalJobsApproved: bigint;
    totalJobsRejected: bigint;
    totalJobsPending: bigint;
    totalApplicationsUnderReview: bigint;
    totalApplicationsInterviewScheduled: bigint;
    totalApplicationsRejected: bigint;
    totalApplicationsSelected: bigint;
    totalCandidates: bigint;
    totalApplicationsShortlisted: bigint;
}
export interface EmployerProfileInput {
    contactPerson: string;
    email: string;
    website: string;
    address: string;
    companyName: string;
    phone: string;
    industry: string;
}
export interface JobListingFilter {
    maxSalary?: bigint;
    maxExperience?: bigint;
    minSalary?: bigint;
    minExperience?: bigint;
    location?: string;
    industry?: string;
}
export interface CandidateProfile {
    id: Principal;
    expectedSalary: bigint;
    createdAt: Time;
    fullName: string;
    email: string;
    experience: bigint;
    resumeBlobId: ExternalBlob;
    phone: string;
    skills: Array<string>;
    location: string;
    currentSalary: bigint;
}
export interface JobListingInput {
    title: string;
    jobType: JobType;
    experienceRequired: bigint;
    description: string;
    salaryMax: bigint;
    salaryMin: bigint;
    location: string;
    industry: string;
}
export interface EmployerProfile {
    id: Principal;
    createdAt: Time;
    contactPerson: string;
    email: string;
    website: string;
    address: string;
    companyName: string;
    phone: string;
    industry: string;
}
export enum ApplicationStatus {
    underReview = "underReview",
    interviewScheduled = "interviewScheduled",
    rejected = "rejected",
    selected = "selected",
    shortlisted = "shortlisted"
}
export enum JobStatus {
    pending = "pending",
    approved = "approved",
    rejected = "rejected"
}
export enum JobType {
    internship = "internship",
    contract = "contract",
    partTime = "partTime",
    fullTime = "fullTime"
}
export enum UserRole {
    admin = "admin",
    user = "user",
    guest = "guest"
}
export enum Variant_admin_employer_candidate {
    admin = "admin",
    employer = "employer",
    candidate = "candidate"
}
export interface backendInterface {
    adminDeleteJobListing(jobId: bigint): Promise<void>;
    adminUpdateJobListing(jobId: bigint, job: JobListingInput, status: JobStatus): Promise<void>;
    applyToJob(jobId: bigint): Promise<void>;
    approveJobListing(jobId: bigint): Promise<void>;
    assignCallerUserRole(user: Principal, role: UserRole): Promise<void>;
    deleteJobListing(jobId: bigint): Promise<void>;
    getAllApplications(): Promise<Array<Application>>;
    getAllApprovedJobs(): Promise<Array<JobListing>>;
    getAllCandidates(): Promise<Array<CandidateProfile>>;
    getAllContactMessages(): Promise<Array<ContactMessage>>;
    getAllEmployers(): Promise<Array<EmployerProfile>>;
    getAnalytics(): Promise<Analytics>;
    getCallerUserProfile(): Promise<UserProfile | null>;
    getCallerUserRole(): Promise<UserRole>;
    getCandidateProfile(): Promise<CandidateProfile | null>;
    getEmployerJobListings(): Promise<Array<JobListing>>;
    getFilteredJobs(filter: JobListingFilter): Promise<Array<JobListing>>;
    getJobApplicants(jobId: bigint): Promise<Array<Application>>;
    getJobListing(jobId: bigint): Promise<JobListing | null>;
    getMyApplications(): Promise<Array<Application>>;
    getUserProfile(user: Principal): Promise<UserProfile | null>;
    isCallerAdmin(): Promise<boolean>;
    postJobListing(job: JobListingInput): Promise<void>;
    registerCandidate(profile: CandidateProfileInput): Promise<void>;
    registerEmployer(profile: EmployerProfileInput): Promise<void>;
    rejectJobListing(jobId: bigint): Promise<void>;
    saveCallerUserProfile(profile: UserProfile): Promise<void>;
    submitContactMessage(msg: ContactMessageInput): Promise<void>;
    updateApplicationStatus(appId: bigint, status: ApplicationStatus): Promise<void>;
    updateCandidateProfile(profile: CandidateProfileInput): Promise<void>;
    updateEmployerProfile(profile: EmployerProfileInput): Promise<void>;
    updateJobListing(jobId: bigint, job: JobListingInput): Promise<void>;
}

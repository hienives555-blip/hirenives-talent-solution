import Array "mo:core/Array";
import Text "mo:core/Text";
import Time "mo:core/Time";
import Map "mo:core/Map";
import Order "mo:core/Order";
import Principal "mo:core/Principal";
import Runtime "mo:core/Runtime";
import MixinAuthorization "authorization/MixinAuthorization";
import AccessControl "authorization/access-control";
import Storage "blob-storage/Storage";
import MixinStorage "blob-storage/Mixin";

actor {
  // Initialize the access control system
  let accessControlState = AccessControl.initState();
  include MixinAuthorization(accessControlState);
  include MixinStorage();

  ///////////////////
  // Types and Enums
  ///////////////////

  public type UserProfile = {
    userType : { #candidate; #employer; #admin };
    name : Text;
  };

  public type CandidateProfile = {
    id : Principal;
    fullName : Text;
    email : Text;
    phone : Text;
    location : Text;
    experience : Nat;
    currentSalary : Nat;
    expectedSalary : Nat;
    skills : [Text];
    resumeBlobId : Storage.ExternalBlob;
    createdAt : Time.Time;
  };

  module CandidateProfile {
    public func compare(a : CandidateProfile, b : CandidateProfile) : Order.Order {
      Text.compare(a.fullName, b.fullName);
    };
  };

  public type EmployerProfile = {
    id : Principal;
    companyName : Text;
    industry : Text;
    contactPerson : Text;
    email : Text;
    phone : Text;
    address : Text;
    website : Text;
    createdAt : Time.Time;
  };

  module EmployerProfile {
    public func compare(a : EmployerProfile, b : EmployerProfile) : Order.Order {
      Text.compare(a.companyName, b.companyName);
    };
  };

  public type JobStatus = {
    #pending;
    #approved;
    #rejected;
  };

  public type JobType = {
    #fullTime;
    #partTime;
    #contract;
    #internship;
  };

  public type JobListing = {
    id : Nat;
    employerId : Principal;
    title : Text;
    location : Text;
    salaryMin : Nat;
    salaryMax : Nat;
    experienceRequired : Nat;
    jobType : JobType;
    industry : Text;
    description : Text;
    status : JobStatus;
    createdAt : Time.Time;
  };

  public type ApplicationStatus = {
    #underReview;
    #shortlisted;
    #interviewScheduled;
    #selected;
    #rejected;
  };

  public type Application = {
    id : Nat;
    candidateId : Principal;
    jobId : Nat;
    status : ApplicationStatus;
    appliedAt : Time.Time;
    lastUpdated : Time.Time;
  };

  public type ContactMessage = {
    id : Nat;
    name : Text;
    email : Text;
    phone : Text;
    message : Text;
    createdAt : Time.Time;
  };

  public type JobListingInput = {
    title : Text;
    location : Text;
    salaryMin : Nat;
    salaryMax : Nat;
    experienceRequired : Nat;
    jobType : JobType;
    industry : Text;
    description : Text;
  };

  public type CandidateProfileInput = {
    fullName : Text;
    email : Text;
    phone : Text;
    location : Text;
    experience : Nat;
    currentSalary : Nat;
    expectedSalary : Nat;
    skills : [Text];
    resumeBlobId : Storage.ExternalBlob;
  };

  public type EmployerProfileInput = {
    companyName : Text;
    industry : Text;
    contactPerson : Text;
    email : Text;
    phone : Text;
    address : Text;
    website : Text;
  };

  public type JobListingFilter = {
    location : ?Text;
    industry : ?Text;
    minExperience : ?Nat;
    maxExperience : ?Nat;
    minSalary : ?Nat;
    maxSalary : ?Nat;
  };

  module JobListingFilter {
    public func compare(a : JobListingFilter, b : JobListingFilter) : Order.Order {
      let locA = switch (a.location) { case (?l) l; case null "" };
      let locB = switch (b.location) { case (?l) l; case null "" };
      switch (Text.compare(locA, locB)) {
        case (#equal) {
          let indA = switch (a.industry) { case (?i) i; case null "" };
          let indB = switch (b.industry) { case (?i) i; case null "" };
          Text.compare(indA, indB);
        };
        case (order) { order };
      };
    };
  };

  public type ContactMessageInput = {
    name : Text;
    email : Text;
    phone : Text;
    message : Text;
  };

  public type Analytics = {
    totalCandidates : Nat;
    totalEmployers : Nat;
    totalJobsPending : Nat;
    totalJobsApproved : Nat;
    totalJobsRejected : Nat;
    totalApplicationsUnderReview : Nat;
    totalApplicationsShortlisted : Nat;
    totalApplicationsInterviewScheduled : Nat;
    totalApplicationsSelected : Nat;
    totalApplicationsRejected : Nat;
  };

  //////////////////////////
  // Persistent Data Stores
  //////////////////////////

  var nextJobId = 1;
  var nextApplicationId = 1;
  var nextContactMessageId = 1;

  let userProfiles = Map.empty<Principal, UserProfile>();
  let candidates = Map.empty<Principal, CandidateProfile>();
  let employers = Map.empty<Principal, EmployerProfile>();
  let jobs = Map.empty<Nat, JobListing>();
  let applications = Map.empty<Nat, Application>();
  let contactMessages = Map.empty<Nat, ContactMessage>();

  ///////////////////////////////
  // User Profile Functions (Required)
  ///////////////////////////////

  public query ({ caller }) func getCallerUserProfile() : async ?UserProfile {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can access profiles");
    };
    userProfiles.get(caller);
  };

  public query ({ caller }) func getUserProfile(user : Principal) : async ?UserProfile {
    if (caller != user and not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Can only view your own profile");
    };
    userProfiles.get(user);
  };

  public shared ({ caller }) func saveCallerUserProfile(profile : UserProfile) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can save profiles");
    };
    userProfiles.add(caller, profile);
  };

  ///////////////////////
  // Candidate Functions
  ///////////////////////

  public shared ({ caller }) func registerCandidate(profile : CandidateProfileInput) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can register as candidates");
    };

    if (candidates.containsKey(caller)) {
      Runtime.trap("Candidate already registered");
    };

    let newProfile = {
      id = caller;
      fullName = profile.fullName;
      email = profile.email;
      phone = profile.phone;
      location = profile.location;
      experience = profile.experience;
      currentSalary = profile.currentSalary;
      expectedSalary = profile.expectedSalary;
      skills = profile.skills;
      resumeBlobId = profile.resumeBlobId;
      createdAt = Time.now();
    };

    candidates.add(caller, newProfile);

    // Update user profile
    let userProfile = {
      userType = #candidate;
      name = profile.fullName;
    };
    userProfiles.add(caller, userProfile);
  };

  public shared ({ caller }) func updateCandidateProfile(profile : CandidateProfileInput) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can update profiles");
    };

    switch (candidates.get(caller)) {
      case (null) {
        Runtime.trap("Candidate not found");
      };
      case (?existing) {
        let updatedProfile = {
          id = existing.id;
          fullName = profile.fullName;
          email = profile.email;
          phone = profile.phone;
          location = profile.location;
          experience = profile.experience;
          currentSalary = profile.currentSalary;
          expectedSalary = profile.expectedSalary;
          skills = profile.skills;
          resumeBlobId = profile.resumeBlobId;
          createdAt = existing.createdAt;
        };
        candidates.add(caller, updatedProfile);

        // Update user profile
        let userProfile = {
          userType = #candidate;
          name = profile.fullName;
        };
        userProfiles.add(caller, userProfile);
      };
    };
  };

  public query ({ caller }) func getCandidateProfile() : async ?CandidateProfile {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can view candidate profiles");
    };
    candidates.get(caller);
  };

  public query ({ caller }) func getAllApprovedJobs() : async [JobListing] {
    // Public access - anyone can view approved jobs
    jobs.values().toArray().filter(
      func(j) {
        j.status == #approved;
      }
    );
  };

  public query ({ caller }) func getFilteredJobs(filter : JobListingFilter) : async [JobListing] {
    // Public access - anyone can filter approved jobs
    let approvedJobs = jobs.values().toArray().filter(
      func(j) {
        j.status == #approved;
      }
    );

    approvedJobs.filter(
      func(j) {
        switch (filter.location) {
          case (?loc) { if (not Text.equal(j.location, loc)) { return false } };
          case (null) {};
        };
        switch (filter.industry) {
          case (?ind) { if (not Text.equal(j.industry, ind)) { return false } };
          case (null) {};
        };
        switch (filter.minExperience) {
          case (?minExp) { if (j.experienceRequired < minExp) { return false } };
          case (null) {};
        };
        switch (filter.maxExperience) {
          case (?maxExp) { if (j.experienceRequired > maxExp) { return false } };
          case (null) {};
        };
        switch (filter.minSalary) {
          case (?minSal) { if (j.salaryMin < minSal) { return false } };
          case (null) {};
        };
        switch (filter.maxSalary) {
          case (?maxSal) { if (j.salaryMax > maxSal) { return false } };
          case (null) {};
        };
        true;
      }
    );
  };

  public shared ({ caller }) func applyToJob(jobId : Nat) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can apply to jobs");
    };

    switch (candidates.get(caller)) {
      case (null) {
        Runtime.trap("Candidate not found");
      };
      case (?_) {
        switch (jobs.get(jobId)) {
          case (null) {
            Runtime.trap("Job not found");
          };
          case (?job) {
            if (job.status != #approved) {
              Runtime.trap("Job is not open for applications");
            };

            let existingApp = applications.values().toArray().find(
              func(a) {
                a.candidateId == caller and a.jobId == jobId
              }
            );

            switch (existingApp) {
              case (?_) {
                Runtime.trap("Already applied to this job");
              };
              case (null) {
                let newApp = {
                  id = nextApplicationId;
                  candidateId = caller;
                  jobId;
                  status = #underReview;
                  appliedAt = Time.now();
                  lastUpdated = Time.now();
                };
                applications.add(nextApplicationId, newApp);
                nextApplicationId += 1;
              };
            };
          };
        };
      };
    };
  };

  public query ({ caller }) func getMyApplications() : async [Application] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can view applications");
    };

    applications.values().toArray().filter(
      func(a) {
        a.candidateId == caller;
      }
    );
  };

  /////////////////////
  // Employer Functions
  /////////////////////

  public shared ({ caller }) func registerEmployer(profile : EmployerProfileInput) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can register as employers");
    };

    if (employers.containsKey(caller)) {
      Runtime.trap("Employer already registered");
    };

    let newProfile = {
      id = caller;
      companyName = profile.companyName;
      industry = profile.industry;
      contactPerson = profile.contactPerson;
      email = profile.email;
      phone = profile.phone;
      address = profile.address;
      website = profile.website;
      createdAt = Time.now();
    };

    employers.add(caller, newProfile);

    // Update user profile
    let userProfile = {
      userType = #employer;
      name = profile.companyName;
    };
    userProfiles.add(caller, userProfile);
  };

  public shared ({ caller }) func updateEmployerProfile(profile : EmployerProfileInput) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can update profiles");
    };

    switch (employers.get(caller)) {
      case (null) {
        Runtime.trap("Employer not found");
      };
      case (?existing) {
        let updatedProfile = {
          id = existing.id;
          companyName = profile.companyName;
          industry = profile.industry;
          contactPerson = profile.contactPerson;
          email = profile.email;
          phone = profile.phone;
          address = profile.address;
          website = profile.website;
          createdAt = existing.createdAt;
        };
        employers.add(caller, updatedProfile);

        // Update user profile
        let userProfile = {
          userType = #employer;
          name = profile.companyName;
        };
        userProfiles.add(caller, userProfile);
      };
    };
  };

  public shared ({ caller }) func postJobListing(job : JobListingInput) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can post jobs");
    };

    switch (employers.get(caller)) {
      case (null) {
        Runtime.trap("Employer not found");
      };
      case (?_) {
        let newJob = {
          id = nextJobId;
          employerId = caller;
          title = job.title;
          location = job.location;
          salaryMin = job.salaryMin;
          salaryMax = job.salaryMax;
          experienceRequired = job.experienceRequired;
          jobType = job.jobType;
          industry = job.industry;
          description = job.description;
          status = #pending;
          createdAt = Time.now();
        };
        jobs.add(nextJobId, newJob);
        nextJobId += 1;
      };
    };
  };

  public shared ({ caller }) func updateJobListing(jobId : Nat, job : JobListingInput) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can update jobs");
    };

    switch (employers.get(caller)) {
      case (null) {
        Runtime.trap("Employer not found");
      };
      case (?_) {
        switch (jobs.get(jobId)) {
          case (null) {
            Runtime.trap("Job not found");
          };
          case (?existing) {
            if (existing.employerId != caller) {
              Runtime.trap("Not authorized to update this job");
            };

            let updatedJob = {
              id = jobId;
              employerId = caller;
              title = job.title;
              location = job.location;
              salaryMin = job.salaryMin;
              salaryMax = job.salaryMax;
              experienceRequired = job.experienceRequired;
              jobType = job.jobType;
              industry = job.industry;
              description = job.description;
              status = #pending;
              createdAt = existing.createdAt;
            };
            jobs.add(jobId, updatedJob);
          };
        };
      };
    };
  };

  public shared ({ caller }) func deleteJobListing(jobId : Nat) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can delete jobs");
    };

    switch (employers.get(caller)) {
      case (null) {
        Runtime.trap("Employer not found");
      };
      case (?_) {
        switch (jobs.get(jobId)) {
          case (null) {
            Runtime.trap("Job not found");
          };
          case (?existing) {
            if (existing.employerId != caller) {
              Runtime.trap("Not authorized to delete this job");
            };
            jobs.remove(jobId);
          };
        };
      };
    };
  };

  public query ({ caller }) func getEmployerJobListings() : async [JobListing] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can view employer jobs");
    };

    jobs.values().toArray().filter(
      func(j) {
        j.employerId == caller;
      }
    );
  };

  public query ({ caller }) func getJobApplicants(jobId : Nat) : async [Application] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can view applicants");
    };

    switch (jobs.get(jobId)) {
      case (null) {
        Runtime.trap("Job not found");
      };
      case (?job) {
        // Admin can view any job's applicants, employer can only view their own
        if (job.employerId != caller and not AccessControl.isAdmin(accessControlState, caller)) {
          Runtime.trap("Not authorized to view applicants for this job");
        };
        applications.values().toArray().filter(
          func(a) {
            a.jobId == jobId;
          }
        );
      };
    };
  };

  public shared ({ caller }) func updateApplicationStatus(appId : Nat, status : ApplicationStatus) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can update application status");
    };

    switch (applications.get(appId)) {
      case (null) {
        Runtime.trap("Application not found");
      };
      case (?app) {
        switch (jobs.get(app.jobId)) {
          case (null) {
            Runtime.trap("Job not found");
          };
          case (?job) {
            // Admin can update any application, employer can only update their own job's applications
            if (job.employerId != caller and not AccessControl.isAdmin(accessControlState, caller)) {
              Runtime.trap("Not authorized to update this application");
            };

            let updatedApp = {
              id = app.id;
              candidateId = app.candidateId;
              jobId = app.jobId;
              status;
              appliedAt = app.appliedAt;
              lastUpdated = Time.now();
            };
            applications.add(appId, updatedApp);
          };
        };
      };
    };
  };

  /////////////////////
  // Admin Functions
  /////////////////////

  public query ({ caller }) func getAllCandidates() : async [CandidateProfile] {
    if (not (AccessControl.isAdmin(accessControlState, caller))) {
      Runtime.trap("Unauthorized: Only admins can view all candidates");
    };
    candidates.values().toArray();
  };

  public query ({ caller }) func getAllEmployers() : async [EmployerProfile] {
    if (not (AccessControl.isAdmin(accessControlState, caller))) {
      Runtime.trap("Unauthorized: Only admins can view all employers");
    };
    employers.values().toArray();
  };

  public shared ({ caller }) func approveJobListing(jobId : Nat) : async () {
    if (not (AccessControl.isAdmin(accessControlState, caller))) {
      Runtime.trap("Unauthorized: Only admins can approve jobs");
    };

    switch (jobs.get(jobId)) {
      case (null) {
        Runtime.trap("Job not found");
      };
      case (?job) {
        let updatedJob = {
          id = job.id;
          employerId = job.employerId;
          title = job.title;
          location = job.location;
          salaryMin = job.salaryMin;
          salaryMax = job.salaryMax;
          experienceRequired = job.experienceRequired;
          jobType = job.jobType;
          industry = job.industry;
          description = job.description;
          status = #approved;
          createdAt = job.createdAt;
        };
        jobs.add(jobId, updatedJob);
      };
    };
  };

  public shared ({ caller }) func rejectJobListing(jobId : Nat) : async () {
    if (not (AccessControl.isAdmin(accessControlState, caller))) {
      Runtime.trap("Unauthorized: Only admins can reject jobs");
    };

    switch (jobs.get(jobId)) {
      case (null) {
        Runtime.trap("Job not found");
      };
      case (?job) {
        let updatedJob = {
          id = job.id;
          employerId = job.employerId;
          title = job.title;
          location = job.location;
          salaryMin = job.salaryMin;
          salaryMax = job.salaryMax;
          experienceRequired = job.experienceRequired;
          jobType = job.jobType;
          industry = job.industry;
          description = job.description;
          status = #rejected;
          createdAt = job.createdAt;
        };
        jobs.add(jobId, updatedJob);
      };
    };
  };

  public shared ({ caller }) func adminUpdateJobListing(jobId : Nat, job : JobListingInput, status : JobStatus) : async () {
    if (not (AccessControl.isAdmin(accessControlState, caller))) {
      Runtime.trap("Unauthorized: Only admins can edit any job");
    };

    switch (jobs.get(jobId)) {
      case (null) {
        Runtime.trap("Job not found");
      };
      case (?existing) {
        let updatedJob = {
          id = jobId;
          employerId = existing.employerId;
          title = job.title;
          location = job.location;
          salaryMin = job.salaryMin;
          salaryMax = job.salaryMax;
          experienceRequired = job.experienceRequired;
          jobType = job.jobType;
          industry = job.industry;
          description = job.description;
          status;
          createdAt = existing.createdAt;
        };
        jobs.add(jobId, updatedJob);
      };
    };
  };

  public shared ({ caller }) func adminDeleteJobListing(jobId : Nat) : async () {
    if (not (AccessControl.isAdmin(accessControlState, caller))) {
      Runtime.trap("Unauthorized: Only admins can delete any job");
    };

    switch (jobs.get(jobId)) {
      case (null) {
        Runtime.trap("Job not found");
      };
      case (?_) {
        jobs.remove(jobId);
      };
    };
  };

  public query ({ caller }) func getAllApplications() : async [Application] {
    if (not (AccessControl.isAdmin(accessControlState, caller))) {
      Runtime.trap("Unauthorized: Only admins can view all applications");
    };
    applications.values().toArray();
  };

  public query ({ caller }) func getAnalytics() : async Analytics {
    if (not (AccessControl.isAdmin(accessControlState, caller))) {
      Runtime.trap("Unauthorized: Only admins can view analytics");
    };

    let allJobs = jobs.values().toArray();
    let allApps = applications.values().toArray();

    {
      totalCandidates = candidates.size();
      totalEmployers = employers.size();
      totalJobsPending = allJobs.filter(func(j) { j.status == #pending }).size();
      totalJobsApproved = allJobs.filter(func(j) { j.status == #approved }).size();
      totalJobsRejected = allJobs.filter(func(j) { j.status == #rejected }).size();
      totalApplicationsUnderReview = allApps.filter(func(a) { a.status == #underReview }).size();
      totalApplicationsShortlisted = allApps.filter(func(a) { a.status == #shortlisted }).size();
      totalApplicationsInterviewScheduled = allApps.filter(func(a) { a.status == #interviewScheduled }).size();
      totalApplicationsSelected = allApps.filter(func(a) { a.status == #selected }).size();
      totalApplicationsRejected = allApps.filter(func(a) { a.status == #rejected }).size();
    };
  };

  public query ({ caller }) func getAllContactMessages() : async [ContactMessage] {
    if (not (AccessControl.isAdmin(accessControlState, caller))) {
      Runtime.trap("Unauthorized: Only admins can view contact messages");
    };
    contactMessages.values().toArray();
  };

  /////////////////////
  // Public Functions
  /////////////////////

  public shared ({ caller }) func submitContactMessage(msg : ContactMessageInput) : async () {
    // Public access - anyone can submit contact messages
    let newMsg = {
      id = nextContactMessageId;
      name = msg.name;
      email = msg.email;
      phone = msg.phone;
      message = msg.message;
      createdAt = Time.now();
    };
    contactMessages.add(nextContactMessageId, newMsg);
    nextContactMessageId += 1;
  };

  public query ({ caller }) func getJobListing(jobId : Nat) : async ?JobListing {
    // Public access - anyone can view a specific job listing
    jobs.get(jobId);
  };
};

# Hirenives Talent Solution

## Current State
New project. No existing code.

## Requested Changes (Diff)

### Add
- Welcome/splash screen with fade-in animation, logo, tagline, and "Enter Website" button
- Home page: hero section, about us, why choose us, industries we serve, call-to-action
- Services page: detailed listing of all recruitment verticals (BPO/KPO, Finance, Corporate, Healthcare, IT, Sales/Marketing) with role-level hiring breakdown
- Job Listings page: job cards with title, location, salary range, experience, job type, apply button; filters by location, industry, experience, salary range
- Candidate portal: registration form (name, email, phone, location, experience, current/expected salary, skills, resume upload, password); dashboard with profile edit, uploaded resume view, applied jobs list, application status tracking (Under Review, Shortlisted, Interview Scheduled, Selected, Rejected)
- Employer portal: registration form (company name, industry, contact person, email, phone, address, website, password); dashboard with post job, edit job, view applicants, shortlist/reject candidate, update application status
- Admin panel: manage candidates, manage employers, approve/edit/delete job posts, track applications, dashboard analytics
- Contact page: contact form (name, email, phone, message), company info (Agra UP address, phone 91-9258688479, email hirenives555@gmail.com, hours 9am-6pm)
- Footer: about company, quick links, Privacy Policy, Terms & Conditions, Replacement Policy, Refund Policy, social media links, copyright notice
- Navigation: Welcome Screen → Home → About → Services → Jobs → Candidate Login → Employer Login → Contact

### Modify
- Nothing (new project)

### Remove
- Nothing (new project)

## Implementation Plan

### Backend (Motoko)
- User authentication with roles: Candidate, Employer, Admin
- Candidate profile storage: name, email, phone, location, experience, salaries, skills, resume blob reference, password hash
- Employer profile storage: company name, industry, contact person, email, phone, address, website
- Job listing storage: title, location, salary range, experience required, job type, industry, employer ID, status (pending/approved/rejected), approved by admin
- Job application storage: candidate ID, job ID, status (UnderReview, Shortlisted, InterviewScheduled, Selected, Rejected), applied timestamp
- Admin functions: list all candidates, list all employers, approve/reject job posts, update application status, analytics (total candidates, employers, jobs, applications)
- Resume file storage using blob-storage component
- Contact form message storage

### Frontend (React + TypeScript)
- Welcome splash screen with animated logo entry and "Enter Website" button that transitions to homepage
- Navbar with links: Home, About, Services, Jobs, Candidate Login, Employer Login, Contact
- Homepage sections: hero, about us, why choose us, industries grid, CTA section
- Services page with tabbed/sectioned industry breakdown
- Jobs listing page with filter sidebar and job cards
- Candidate registration and login pages
- Candidate dashboard: profile editor, resume viewer, applied jobs with status badges
- Employer registration and login pages
- Employer dashboard: job posting form, job list with edit, applicant list per job with shortlist/reject/status actions
- Admin dashboard: analytics cards, tabbed views for candidates/employers/jobs/applications management
- Contact page with form and company info card
- Footer with policy links and social icons

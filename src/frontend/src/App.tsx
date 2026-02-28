import { Toaster } from "@/components/ui/sonner";
import {
  Outlet,
  RouterProvider,
  createRootRoute,
  createRoute,
  createRouter,
} from "@tanstack/react-router";
import AdminPage from "./pages/AdminPage";
import CandidateDashboardPage from "./pages/CandidateDashboardPage";
import CandidateLoginPage from "./pages/CandidateLoginPage";
import CandidateRegisterPage from "./pages/CandidateRegisterPage";
import ContactPage from "./pages/ContactPage";
import EmployerDashboardPage from "./pages/EmployerDashboardPage";
import EmployerLoginPage from "./pages/EmployerLoginPage";
import EmployerRegisterPage from "./pages/EmployerRegisterPage";
import HomePage from "./pages/HomePage";
import JobDetailPage from "./pages/JobDetailPage";
import JobsPage from "./pages/JobsPage";
import PrivacyPolicyPage from "./pages/PrivacyPolicyPage";
import RefundPolicyPage from "./pages/RefundPolicyPage";
import ReplacementPolicyPage from "./pages/ReplacementPolicyPage";
import ServicesPage from "./pages/ServicesPage";
import TermsPage from "./pages/TermsPage";
import WelcomePage from "./pages/WelcomePage";

const rootRoute = createRootRoute({
  component: () => <Outlet />,
});

const welcomeRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/",
  component: WelcomePage,
});
const homeRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/home",
  component: HomePage,
});
const servicesRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/services",
  component: ServicesPage,
});
const jobsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/jobs",
  component: JobsPage,
});
const jobDetailRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/jobs/$id",
  component: JobDetailPage,
});
const candidateRegisterRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/candidate/register",
  component: CandidateRegisterPage,
});
const candidateLoginRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/candidate/login",
  component: CandidateLoginPage,
});
const candidateDashboardRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/candidate/dashboard",
  component: CandidateDashboardPage,
});
const employerRegisterRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/employer/register",
  component: EmployerRegisterPage,
});
const employerLoginRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/employer/login",
  component: EmployerLoginPage,
});
const employerDashboardRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/employer/dashboard",
  component: EmployerDashboardPage,
});
const adminRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/admin",
  component: AdminPage,
});
const contactRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/contact",
  component: ContactPage,
});
const privacyRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/privacy-policy",
  component: PrivacyPolicyPage,
});
const termsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/terms",
  component: TermsPage,
});
const replacementRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/replacement-policy",
  component: ReplacementPolicyPage,
});
const refundRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/refund-policy",
  component: RefundPolicyPage,
});

const routeTree = rootRoute.addChildren([
  welcomeRoute,
  homeRoute,
  servicesRoute,
  jobsRoute,
  jobDetailRoute,
  candidateRegisterRoute,
  candidateLoginRoute,
  candidateDashboardRoute,
  employerRegisterRoute,
  employerLoginRoute,
  employerDashboardRoute,
  adminRoute,
  contactRoute,
  privacyRoute,
  termsRoute,
  replacementRoute,
  refundRoute,
]);

const router = createRouter({ routeTree });

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}

export default function App() {
  return (
    <>
      <RouterProvider router={router} />
      <Toaster richColors position="top-right" />
    </>
  );
}

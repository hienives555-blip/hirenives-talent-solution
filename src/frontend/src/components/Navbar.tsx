import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Link, useNavigate, useRouterState } from "@tanstack/react-router";
import {
  Briefcase,
  ChevronDown,
  LayoutDashboard,
  LogOut,
  Menu,
  Shield,
  X,
} from "lucide-react";
import { useState } from "react";
import { Variant_admin_employer_candidate } from "../backend.d";
import { useInternetIdentity } from "../hooks/useInternetIdentity";
import { useCallerUserProfile } from "../hooks/useQueries";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const routerState = useRouterState();
  const navigate = useNavigate();
  const { identity, clear } = useInternetIdentity();
  const { data: userProfile } = useCallerUserProfile();

  const isLoggedIn = !!identity;
  const isCandidate =
    userProfile?.userType === Variant_admin_employer_candidate.candidate;
  const isEmployer =
    userProfile?.userType === Variant_admin_employer_candidate.employer;
  const isAdmin =
    userProfile?.userType === Variant_admin_employer_candidate.admin;

  const navLinks = [
    { label: "Home", href: "/home" },
    { label: "About", href: "/home#about" },
    { label: "Services", href: "/services" },
    { label: "Jobs", href: "/jobs" },
    { label: "Contact", href: "/contact" },
  ];

  const handleLogout = () => {
    clear();
    void navigate({ to: "/home" });
  };

  const isActive = (href: string) => {
    if (href.includes("#")) return false;
    return routerState.location.pathname === href;
  };

  return (
    <nav className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm border-b border-border shadow-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/home" className="flex items-center gap-3 shrink-0">
            <img
              src="/assets/generated/hirenives-logo-transparent.dim_300x300.png"
              alt="Hirenives"
              className="h-10 w-10 object-contain"
            />
            <div className="hidden sm:block">
              <div className="text-navy font-display font-bold text-lg leading-tight">
                Hirenives
              </div>
              <div className="text-muted-foreground text-xs font-body">
                Talent Solution
              </div>
            </div>
          </Link>

          {/* Desktop nav links */}
          <div className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                to={link.href as "/home"}
                className={`px-3 py-2 text-sm font-body font-medium rounded-md transition-colors ${
                  isActive(link.href)
                    ? "text-navy bg-secondary"
                    : "text-foreground hover:text-navy hover:bg-secondary"
                }`}
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Right side actions */}
          <div className="hidden lg:flex items-center gap-2">
            {isLoggedIn && isAdmin && (
              <Button
                variant="outline"
                size="sm"
                className="gap-1.5 border-navy text-navy hover:bg-navy hover:text-white"
                onClick={() => void navigate({ to: "/admin" })}
              >
                <Shield className="h-3.5 w-3.5" />
                Admin Panel
              </Button>
            )}
            {isLoggedIn && isCandidate && (
              <Button
                variant="outline"
                size="sm"
                className="gap-1.5 border-navy text-navy hover:bg-navy hover:text-white"
                onClick={() => void navigate({ to: "/candidate/dashboard" })}
              >
                <LayoutDashboard className="h-3.5 w-3.5" />
                My Dashboard
              </Button>
            )}
            {isLoggedIn && isEmployer && (
              <Button
                variant="outline"
                size="sm"
                className="gap-1.5 border-navy text-navy hover:bg-navy hover:text-white"
                onClick={() => void navigate({ to: "/employer/dashboard" })}
              >
                <LayoutDashboard className="h-3.5 w-3.5" />
                My Dashboard
              </Button>
            )}
            {isLoggedIn && (
              <Button
                variant="ghost"
                size="sm"
                className="gap-1.5 text-destructive hover:text-destructive"
                onClick={handleLogout}
              >
                <LogOut className="h-3.5 w-3.5" />
                Logout
              </Button>
            )}
            {!isLoggedIn && (
              <>
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button
                      variant="outline"
                      size="sm"
                      className="gap-1.5 border-navy text-navy hover:bg-navy hover:text-white"
                    >
                      <Briefcase className="h-3.5 w-3.5" />
                      Candidate
                      <ChevronDown className="h-3 w-3" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuItem
                      onClick={() => void navigate({ to: "/candidate/login" })}
                    >
                      Login
                    </DropdownMenuItem>
                    <DropdownMenuItem
                      onClick={() =>
                        void navigate({ to: "/candidate/register" })
                      }
                    >
                      Register
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button
                      size="sm"
                      className="gap-1.5 bg-navy text-white hover:bg-navy-dark"
                    >
                      <Briefcase className="h-3.5 w-3.5" />
                      Employer
                      <ChevronDown className="h-3 w-3" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuItem
                      onClick={() => void navigate({ to: "/employer/login" })}
                    >
                      Login
                    </DropdownMenuItem>
                    <DropdownMenuItem
                      onClick={() =>
                        void navigate({ to: "/employer/register" })
                      }
                    >
                      Register
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </>
            )}
          </div>

          {/* Mobile menu button */}
          <button
            type="button"
            className="lg:hidden p-2 rounded-md text-foreground hover:bg-secondary"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            {menuOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="lg:hidden border-t border-border bg-white">
          <div className="px-4 py-3 space-y-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                to={link.href as "/home"}
                className="block px-3 py-2 text-sm font-body font-medium rounded-md text-foreground hover:text-navy hover:bg-secondary"
                onClick={() => setMenuOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <div className="pt-3 border-t border-border space-y-2">
              {isLoggedIn && isAdmin && (
                <Button
                  variant="outline"
                  size="sm"
                  className="w-full gap-1.5 border-navy text-navy"
                  onClick={() => {
                    void navigate({ to: "/admin" });
                    setMenuOpen(false);
                  }}
                >
                  <Shield className="h-3.5 w-3.5" />
                  Admin Panel
                </Button>
              )}
              {isLoggedIn && (isCandidate || isEmployer) && (
                <Button
                  variant="outline"
                  size="sm"
                  className="w-full gap-1.5 border-navy text-navy"
                  onClick={() => {
                    void navigate({
                      to: isCandidate
                        ? "/candidate/dashboard"
                        : "/employer/dashboard",
                    });
                    setMenuOpen(false);
                  }}
                >
                  <LayoutDashboard className="h-3.5 w-3.5" />
                  My Dashboard
                </Button>
              )}
              {isLoggedIn && (
                <Button
                  variant="ghost"
                  size="sm"
                  className="w-full gap-1.5 text-destructive"
                  onClick={() => {
                    handleLogout();
                    setMenuOpen(false);
                  }}
                >
                  <LogOut className="h-3.5 w-3.5" />
                  Logout
                </Button>
              )}
              {!isLoggedIn && (
                <>
                  <Button
                    variant="outline"
                    size="sm"
                    className="w-full border-navy text-navy"
                    onClick={() => {
                      void navigate({ to: "/candidate/login" });
                      setMenuOpen(false);
                    }}
                  >
                    Candidate Login
                  </Button>
                  <Button
                    size="sm"
                    className="w-full bg-navy text-white"
                    onClick={() => {
                      void navigate({ to: "/employer/login" });
                      setMenuOpen(false);
                    }}
                  >
                    Employer Login
                  </Button>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}

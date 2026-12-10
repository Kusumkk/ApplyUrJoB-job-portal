
import { Link } from "react-router-dom";
import {
  BriefcaseBusiness,
  Mail,
  MapPin,
  ArrowRight,
  ArrowUpRight,
  Sparkles,
} from "lucide-react";

function Footer() {
  return (
    <footer className="relative overflow-hidden bg-slate-950 text-slate-300">
      {/* Background decoration */}
      <div className="pointer-events-none absolute -right-32 -top-40 h-80 w-80 rounded-full bg-blue-600/10 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-40 -left-32 h-80 w-80 rounded-full bg-indigo-600/10 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-6">
        {/* Main Footer */}
        <div className="grid gap-12 py-14 sm:grid-cols-2 lg:grid-cols-4 lg:gap-10 lg:py-16">

          {/* Brand */}
          <div>
            <Link
              to="/"
              className="inline-flex items-center text-2xl font-extrabold tracking-tight transition hover:opacity-80"
            >
              <span className="text-blue-400">Apply</span>
              <span className="text-white">UrJoB</span>
              <span className="mb-1 ml-1.5 h-1.5 w-1.5 self-end rounded-full bg-orange-400" />
            </Link>

            <div className="mt-4 inline-flex items-center gap-2 rounded-full border border-blue-400/20 bg-blue-400/10 px-3 py-1.5 text-xs font-semibold text-blue-300">
              <Sparkles size={13} />
              Your Career, Your Future
            </div>

            <p className="mt-5 max-w-xs text-sm leading-7 text-slate-400">
              Discover career opportunities, connect with organizations,
              and take the next step in your professional journey with
              ApplyUrJoB.
            </p>

            <Link
              to="/jobs"
              className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-blue-400 transition hover:gap-3 hover:text-blue-300"
            >
              Explore Opportunities
              <ArrowRight size={16} />
            </Link>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="mb-6 text-base font-bold !text-blue-400">
              Quick Links
            </h3>

            <ul className="space-y-4 text-sm">
              <li>
                <Link to="/" className="transition hover:text-blue-400">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/jobs" className="transition hover:text-blue-400">
                  Browse Jobs
                </Link>
              </li>
              <li>
                <Link to="/register" className="transition hover:text-blue-400">
                  Create Account
                </Link>
              </li>
              <li>
                <Link to="/login" className="transition hover:text-blue-400">
                  Login
                </Link>
              </li>
            </ul>
          </div>

          {/* Job Seekers */}
          <div>
            <h3 className="mb-6 text-base font-bold !text-blue-400">
              For Job Seekers
            </h3>

            <ul className="space-y-4 text-sm">
              <li>
                <Link to="/jobs" className="transition hover:text-blue-400">
                  Explore Opportunities
                </Link>
              </li>
              <li>
                <Link to="/profile" className="transition hover:text-blue-400">
                  My Profile
                </Link>
              </li>
              <li>
                <Link to="/my-applications" className="transition hover:text-blue-400">
                  My Applications
                </Link>
              </li>
              <li>
                <Link to="/register" className="transition hover:text-blue-400">
                  Get Started
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="mb-6 text-base font-bold !text-blue-400">
              Get in Touch
            </h3>

            <p className="mb-5 text-sm leading-6 text-slate-400">
              Have questions or feedback? We'd love to hear from you.
            </p>

            <div className="space-y-5 text-sm">
              <div className="flex items-start gap-3">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-blue-500/10 text-blue-400">
                  <BriefcaseBusiness size={17} />
                </div>
                <p className="pt-1 leading-6 text-slate-400">
                  Building better career opportunities.
                </p>
              </div>

              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-blue-500/10 text-blue-400">
                  <MapPin size={17} />
                </div>
                <span className="text-slate-400">India</span>
              </div>

              <a
                href="mailto:228r1a05e8@gmail.com"
                className="group flex items-center gap-3 transition hover:text-blue-400"
              >
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-blue-500/10 text-blue-400">
                  <Mail size={17} />
                </div>
                <span className="break-all">228r1a05e8@gmail.com</span>
                <ArrowUpRight
                  size={14}
                  className="shrink-0 opacity-0 transition group-hover:opacity-100"
                />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="flex flex-col items-center justify-between gap-4 border-t border-white/10 py-7 text-center md:flex-row md:text-left">
          <p className="text-xs text-slate-500">
            © {new Date().getFullYear()} ApplyUrJoB. All rights reserved.
          </p>

          <p className="text-xs text-slate-500">
            Made to connect talent with opportunity.
          </p>

          <Link
            to="/"
            className="text-xs font-semibold text-slate-400 transition hover:text-blue-400"
          >
            Back to Home ↑
          </Link>
        </div>
      </div>
    </footer>
  );
}

export default Footer;


import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import toast from "react-hot-toast";
import {
  BriefcaseBusiness,
  Building2,
  MapPin,
  CalendarDays,
  ExternalLink,
  RefreshCw,
  ClipboardList,
  Clock3,
  CheckCircle2,
  Trophy,
  ArrowUpRight,
  Search,
} from "lucide-react";

const STATUSES = [
  "Applied",
  "In Progress",
  "Submitted",
  "Assessment",
  "Interview",
  "Offer",
  "Rejected",
  "Withdrawn",
];

const API_URL =
  import.meta.env.VITE_API_URL || "http://localhost:5000";

function MyApplications() {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [updatingId, setUpdatingId] = useState(null);

  const fetchApplications = async () => {
    try {
      const token = localStorage.getItem("token");

      const response = await axios.get(
        `${API_URL}/api/applications`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setApplications(response.data);
    } catch (error) {
      console.error(
        "Fetch Applications Error:",
        error.response?.data || error
      );

      toast.error(
        error.response?.data?.message ||
          "Unable to load your applications"
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
  const controller = new AbortController();

  const loadApplications = async () => {
    try {
      const token = localStorage.getItem("token");

      const response = await axios.get(
        `${API_URL}/api/applications`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
          signal: controller.signal,
        }
      );

      if (!controller.signal.aborted) {
        setApplications(response.data);
      }
    } catch (error) {
      if (!controller.signal.aborted) {
        console.error(
          "Fetch Applications Error:",
          error.response?.data || error
        );

        toast.error(
          error.response?.data?.message ||
            "Unable to load your applications"
        );
      }
    } finally {
      if (!controller.signal.aborted) {
        setLoading(false);
      }
    }
  };

  loadApplications();

  return () => controller.abort();
}, []);

  const handleStatusChange = async (applicationId, newStatus) => {
    try {
      setUpdatingId(applicationId);

      const token = localStorage.getItem("token");

      await axios.put(
        `${API_URL}/api/applications/${applicationId}`,
        { status: newStatus },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setApplications((previousApplications) =>
        previousApplications.map((application) =>
          application._id === applicationId
            ? { ...application, status: newStatus }
            : application
        )
      );

      toast.success("Application status updated");
    } catch (error) {
      console.error(
        "Update Status Error:",
        error.response?.data || error
      );

      toast.error(
        error.response?.data?.message ||
          "Unable to update application status"
      );
    } finally {
      setUpdatingId(null);
    }
  };

  const openApplicationLink = (applicationUrl) => {
    try {
      const url = new URL(applicationUrl);

      if (!["http:", "https:"].includes(url.protocol)) {
        toast.error("Invalid application link");
        return;
      }

      window.open(url.href, "_blank", "noopener,noreferrer");
    } catch {
      toast.error("Application link is unavailable");
    }
  };

  const getStatusStyle = (status) => {
    const styles = {
      Applied: "bg-blue-50 text-blue-700 ring-blue-600/10",
      "In Progress": "bg-amber-50 text-amber-700 ring-amber-600/10",
      Submitted: "bg-indigo-50 text-indigo-700 ring-indigo-600/10",
      Assessment: "bg-purple-50 text-purple-700 ring-purple-600/10",
      Interview: "bg-cyan-50 text-cyan-700 ring-cyan-600/10",
      Offer: "bg-emerald-50 text-emerald-700 ring-emerald-600/10",
      Rejected: "bg-red-50 text-red-700 ring-red-600/10",
      Withdrawn: "bg-slate-100 text-slate-600 ring-slate-500/10",
    };

    return styles[status] || "bg-slate-100 text-slate-600";
  };

  const activeApplications = applications.filter((app) =>
    ["Applied", "In Progress", "Submitted", "Assessment", "Interview"].includes(
      app.status
    )
  ).length;

  const interviewApplications = applications.filter(
    (app) => app.status === "Interview"
  ).length;

  const offerApplications = applications.filter(
    (app) => app.status === "Offer"
  ).length;

  const formatDate = (date) => {
    if (!date) return "Date unavailable";

    const parsedDate = new Date(date);

    if (Number.isNaN(parsedDate.getTime())) {
      return "Date unavailable";
    }

    return parsedDate.toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-50">
        <div className="text-center">
          <RefreshCw
            className="mx-auto animate-spin text-blue-600"
            size={34}
          />
          <p className="mt-4 text-sm font-medium text-slate-500">
            Loading your applications...
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <section className="relative overflow-hidden bg-slate-950 text-white">
        <div className="pointer-events-none absolute -right-20 -top-32 h-80 w-80 rounded-full bg-blue-600/20 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-40 left-1/3 h-80 w-80 rounded-full bg-indigo-600/20 blur-3xl" />

        <div className="relative mx-auto max-w-6xl px-6 py-12 md:py-16">
          <div className="flex flex-col justify-between gap-8 sm:flex-row sm:items-center">
            <div>
              <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-blue-400/20 bg-blue-400/10 px-3 py-1.5 text-sm font-medium text-blue-300">
                <ClipboardList size={16} />
                Career Dashboard
              </div>

              <h1 className="text-3xl font-extrabold !text-white md:text-4xl">
                My Applications
              </h1>

              <p className="mt-3 max-w-xl text-sm leading-6 text-slate-300 md:text-base">
                Keep track of your job applications, monitor progress,
                and stay organized throughout your job search.
              </p>
            </div>

            <Link
              to="/jobs"
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-blue-600 px-6 py-3.5 font-semibold text-white shadow-lg shadow-blue-600/20 transition hover:bg-blue-500"
            >
              <BriefcaseBusiness size={18} />
              Explore Jobs
              <ArrowUpRight size={17} />
            </Link>
          </div>
        </div>
      </section>

      <main className="mx-auto max-w-6xl px-6 py-10">
        {/* Statistics */}
        <div className="mb-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
            <div className="flex items-center justify-between">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                <ClipboardList size={23} />
              </div>
              <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                Total
              </span>
            </div>
            <p className="mt-5 text-3xl font-extrabold text-slate-900">
              {applications.length}
            </p>
            <p className="mt-1 text-sm text-slate-500">
              Tracked Applications
            </p>
          </div>

          <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
            <div className="flex items-center justify-between">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-amber-50 text-amber-600">
                <Clock3 size={23} />
              </div>
              <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                Active
              </span>
            </div>
            <p className="mt-5 text-3xl font-extrabold text-slate-900">
              {activeApplications}
            </p>
            <p className="mt-1 text-sm text-slate-500">
              Ongoing Applications
            </p>
          </div>

          <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
            <div className="flex items-center justify-between">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-cyan-50 text-cyan-600">
                <CheckCircle2 size={23} />
              </div>
              <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                Interview
              </span>
            </div>
            <p className="mt-5 text-3xl font-extrabold text-slate-900">
              {interviewApplications}
            </p>
            <p className="mt-1 text-sm text-slate-500">
              Interview Stage
            </p>
          </div>

          <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
            <div className="flex items-center justify-between">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
                <Trophy size={23} />
              </div>
              <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                Success
              </span>
            </div>
            <p className="mt-5 text-3xl font-extrabold text-slate-900">
              {offerApplications}
            </p>
            <p className="mt-1 text-sm text-slate-500">
              Offers Received
            </p>
          </div>
        </div>

        {/* Applications Heading */}
        <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h2 className="text-2xl font-bold text-slate-900">
              Your Job Applications
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Manage and update your application progress.
            </p>
          </div>

          {applications.length > 0 && (
            <button
              onClick={() => {
                setLoading(true);
                fetchApplications();
              }}
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-600 transition hover:border-blue-200 hover:bg-blue-50 hover:text-blue-700"
            >
              <RefreshCw size={16} />
              Refresh
            </button>
          )}
        </div>

        {/* Empty State */}
        {applications.length === 0 ? (
          <div className="rounded-2xl border border-slate-100 bg-white px-6 py-16 text-center shadow-sm">
            <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-2xl bg-blue-50 text-blue-600">
              <Search size={34} />
            </div>

            <h2 className="mt-6 text-xl font-bold text-slate-900">
              No Applications Yet
            </h2>

            <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-slate-500">
              Your tracked job applications will appear here.
              Start exploring opportunities and keep your career journey
              organized.
            </p>

            <Link
              to="/jobs"
              className="mt-7 inline-flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white transition hover:bg-blue-700"
            >
              <BriefcaseBusiness size={18} />
              Browse Jobs
            </Link>
          </div>
        ) : (
          /* Applications List */
          <div className="space-y-5">
            {applications.map((application) => (
              <div
                key={application._id}
                className="group rounded-2xl border border-slate-100 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-0.5 hover:border-blue-100 hover:shadow-lg"
              >
                <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
                  {/* Job Information */}
                  <div className="min-w-0 flex-1">
                    <div className="flex items-start gap-4">
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 to-indigo-600 text-white shadow-md shadow-blue-600/15">
                        <BriefcaseBusiness size={22} />
                      </div>

                      <div className="min-w-0 flex-1">
                        <h3 className="break-words text-lg font-bold text-slate-900 transition group-hover:text-blue-700 md:text-xl">
                          {application.jobTitle}
                        </h3>

                        <p className="mt-1 flex items-center gap-2 text-sm font-medium text-slate-600">
                          <Building2 size={16} className="shrink-0 text-slate-400" />
                          {application.company}
                        </p>
                      </div>
                    </div>

                    <div className="mt-5 flex flex-wrap gap-x-5 gap-y-3 text-sm text-slate-500">
                      <span className="flex items-center gap-2">
                        <CalendarDays size={16} className="text-slate-400" />
                        Applied {formatDate(application.appliedAt)}
                      </span>

                      {application.jobId?.location && (
                        <span className="flex items-center gap-2">
                          <MapPin size={16} className="text-slate-400" />
                          {application.jobId.location}
                        </span>
                      )}
                    </div>

                    <div className="mt-5">
                      <span
                        className={`inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-bold ring-1 ring-inset ${getStatusStyle(
                          application.status
                        )}`}
                      >
                        <span className="h-1.5 w-1.5 rounded-full bg-current" />
                        {application.status}
                      </span>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex w-full flex-col gap-3 border-t border-slate-100 pt-5 sm:flex-row lg:w-64 lg:flex-col lg:border-l lg:border-t-0 lg:pl-6 lg:pt-0">
                    <div className="flex-1">
                      <label
                        htmlFor={`status-${application._id}`}
                        className="mb-2 block text-xs font-bold uppercase tracking-wider text-slate-500"
                      >
                        Update Status
                      </label>

                      <select
                        id={`status-${application._id}`}
                        value={application.status}
                        disabled={updatingId === application._id}
                        onChange={(event) =>
                          handleStatusChange(
                            application._id,
                            event.target.value
                          )
                        }
                        className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-3 text-sm font-medium text-slate-700 outline-none transition focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-500/10 disabled:cursor-not-allowed disabled:opacity-60"
                      >
                        {STATUSES.map((status) => (
                          <option key={status} value={status}>
                            {status}
                          </option>
                        ))}
                      </select>
                    </div>

                    <button
                      type="button"
                      onClick={() =>
                        openApplicationLink(application.applicationUrl)
                      }
                      className="flex items-center justify-center gap-2 rounded-xl border border-blue-100 bg-blue-50 px-4 py-3 text-sm font-semibold text-blue-700 transition hover:border-blue-600 hover:bg-blue-600 hover:text-white"
                    >
                      Visit Application
                      <ExternalLink size={16} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Footer Note */}
        {applications.length > 0 && (
          <p className="mt-7 text-center text-xs leading-5 text-slate-400">
            Application statuses are managed by you and can be updated
            whenever your recruitment progress changes.
          </p>
        )}
      </main>
    </div>
  );
}

export default MyApplications;

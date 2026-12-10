
import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import axios from "axios";
import toast from "react-hot-toast";
import {
  MapPin,
  Briefcase,
  Building2,
  IndianRupee,
  ArrowLeft,
  ExternalLink,
  GraduationCap,
  Clock3,
  Sparkles,
  CheckCircle2,
  FileText,
} from "lucide-react";

function JobDetails() {
  const { id } = useParams();

  const [job, setJob] = useState(null);
  const [loading, setLoading] = useState(true);
  const [applying, setApplying] = useState(false);

  const API_URL =
    import.meta.env.VITE_API_URL || "http://localhost:5000";

  useEffect(() => {
    const fetchJob = async () => {
      try {
        const token = localStorage.getItem("token");

        const response = await axios.get(
          `${API_URL}/api/jobs/${id}`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        setJob(response.data);
      } catch (error) {
        console.error("Job Details Error:", error.response?.data || error);
        toast.error(
          error.response?.data?.message || "Unable to load job details"
        );
      } finally {
        setLoading(false);
      }
    };

    fetchJob();
  }, [id, API_URL]);

  const handleApply = async () => {
    if (applying) return;

    if (!job?.applicationUrl) {
      toast.error("Application link is unavailable");
      return;
    }

    const token = localStorage.getItem("token");

    if (!token) {
      toast.error("Please login to apply for this job");
      return;
    }

    let url;

    try {
      url = new URL(job.applicationUrl);

      if (!["http:", "https:"].includes(url.protocol)) {
        toast.error("Invalid application link");
        return;
      }
    } catch {
      toast.error("Invalid application link");
      return;
    }

    // Open a temporary tab immediately to avoid popup blocking.
    const newTab = window.open("about:blank", "_blank");

    if (!newTab) {
      toast.error("Please allow pop-ups to continue");
      return;
    }

    newTab.opener = null;
    setApplying(true);

    try {
      await axios.post(
        `${API_URL}/api/applications`,
        {
          jobId: job._id || id,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      toast.success("Application tracked successfully!");
      newTab.location.replace(url.href);
    } catch (error) {
      newTab.close();

      const status = error.response?.status;
      const message = error.response?.data?.message;

      if (status === 409) {
        toast.error("You have already tracked this application.");
      } else if (status === 401) {
        toast.error("Session expired. Please login again.");
      } else {
        toast.error(message || "Unable to track your application");
      }

      console.error("Apply Job Error:", error.response?.data || error);
    } finally {
      setApplying(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50 px-6 py-20">
        <div className="mx-auto max-w-5xl animate-pulse space-y-5">
          <div className="h-5 w-32 rounded bg-slate-200" />
          <div className="rounded-2xl bg-white p-10 shadow-sm">
            <div className="h-8 w-2/3 rounded bg-slate-200" />
            <div className="mt-5 h-5 w-1/3 rounded bg-slate-200" />
            <div className="mt-10 h-28 rounded bg-slate-100" />
          </div>
        </div>
      </div>
    );
  }

  if (!job) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-50 px-6">
        <div className="w-full max-w-md rounded-2xl border border-slate-100 bg-white p-10 text-center shadow-sm">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-50 text-blue-600">
            <Briefcase size={30} />
          </div>

          <h1 className="mt-5 text-2xl font-bold text-slate-900">
            Job Not Found
          </h1>

          <p className="mt-2 text-slate-500">
            This job may have been removed or is no longer available.
          </p>

          <Link
            to="/jobs"
            className="mt-6 inline-flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white transition hover:bg-blue-700"
          >
            <ArrowLeft size={17} />
            Back to Jobs
          </Link>
        </div>
      </div>
    );
  }

  const jobInformation = [
    {
      icon: Building2,
      label: "Company",
      value: job.company || "Not specified",
    },
    {
      icon: MapPin,
      label: "Location",
      value: job.location || "Not specified",
    },
    {
      icon: Briefcase,
      label: "Experience",
      value: job.experience || "Not specified",
    },
    {
      icon: IndianRupee,
      label: "Annual Salary",
      value:
        job.salary != null
          ? `₹${Number(job.salary).toLocaleString("en-IN")}`
          : "Not disclosed",
    },
    {
      icon: GraduationCap,
      label: "Eligibility",
      value: job.eligibility || "Not specified",
    },
    {
      icon: Clock3,
      label: "Employment Type",
      value: job.employmentType || "Full-time",
    },
  ];

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Top banner */}
      <section className="relative overflow-hidden bg-slate-950 text-white">
        <div className="absolute -right-20 -top-24 h-80 w-80 rounded-full bg-blue-500/20 blur-3xl" />
        <div className="absolute -bottom-32 left-20 h-72 w-72 rounded-full bg-indigo-500/20 blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-6 py-12 md:py-16">
          <Link
            to="/jobs"
            className="inline-flex items-center gap-2 text-sm font-medium text-slate-300 transition hover:text-white"
          >
            <ArrowLeft size={17} />
            Back to Jobs
          </Link>

          <div className="mt-9 flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <div className="max-w-3xl">
              <span className="inline-flex items-center gap-2 rounded-full border border-blue-400/30 bg-blue-400/10 px-4 py-2 text-xs font-semibold text-blue-200">
                <Sparkles size={15} />
                Career Opportunity
              </span>

              <h1 className="!text-white mt-5 text-3xl font-extrabold leading-tight tracking-tight md:text-5xl">
  {job.title}
</h1>

              <p className="mt-4 text-xl font-semibold text-blue-400">
                {job.company}
              </p>

              <div className="mt-6 flex flex-wrap gap-3">
                <span className="inline-flex items-center gap-2 rounded-lg bg-white/10 px-4 py-2 text-sm text-slate-200">
                  <MapPin size={16} />
                  {job.location || "Location not specified"}
                </span>

                <span className="inline-flex items-center gap-2 rounded-lg bg-white/10 px-4 py-2 text-sm text-slate-200">
                  <Briefcase size={16} />
                  {job.employmentType || "Full-time"}
                </span>
              </div>
            </div>

            <div className="w-full rounded-2xl border border-white/10 bg-white/10 p-5 backdrop-blur-md lg:w-72">
              <p className="text-sm text-slate-300">Annual Salary</p>

              <p className="mt-2 text-2xl font-bold text-white">
                {job.salary != null
                  ? `₹${Number(job.salary).toLocaleString("en-IN")}`
                  : "Not disclosed"}
              </p>

              <button
                onClick={handleApply}
                disabled={applying}
                className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-6 py-4 font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {applying ? "Processing..." : "Apply Now"}
                {!applying && <ExternalLink size={18} />}
              </button>

              <p className="mt-3 text-center text-xs text-slate-300">
                Opens the company's application website
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Main content */}
      <main className="mx-auto max-w-7xl px-6 py-12">
        <div className="grid gap-8 lg:grid-cols-3">
          {/* Left content */}
          <div className="space-y-8 lg:col-span-2">
            {/* Overview */}
            <section className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm md:p-8">
              <div className="mb-7">
                <p className="text-sm font-semibold uppercase tracking-wider text-blue-600">
                  Position information
                </p>

                <h2 className="mt-2 text-2xl font-bold text-slate-900">
                  Job Overview
                </h2>
              </div>

              <div className="grid gap-7 sm:grid-cols-2">
                {jobInformation.map((item) => {
                  const Icon = item.icon;

                  return (
                    <div key={item.label} className="flex items-start gap-4">
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                        <Icon size={21} />
                      </div>

                      <div>
                        <p className="text-sm text-slate-500">
                          {item.label}
                        </p>
                        <p className="mt-1 font-semibold text-slate-900">
                          {item.value}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>

            {/* Description */}
            <section className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm md:p-8">
              <div className="mb-6">
                <p className="text-sm font-semibold uppercase tracking-wider text-blue-600">
                  About the role
                </p>

                <h2 className="mt-2 text-2xl font-bold text-slate-900">
                  Job Description
                </h2>
              </div>

              <div className="whitespace-pre-line text-base leading-8 text-slate-600">
                {job.description || "No job description available."}
              </div>
            </section>

            {/* Skills */}
            {job.skills?.length > 0 && (
              <section className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm md:p-8">
                <p className="text-sm font-semibold uppercase tracking-wider text-blue-600">
                  Skills and qualifications
                </p>

                <h2 className="mt-2 text-2xl font-bold text-slate-900">
                  Required Skills
                </h2>

                <p className="mt-2 text-sm text-slate-500">
                  Skills associated with this opportunity.
                </p>

                <div className="mt-6 flex flex-wrap gap-3">
                  {job.skills.map((skill, index) => (
                    <span
                      key={`${skill}-${index}`}
                      className="inline-flex items-center gap-2 rounded-xl border border-blue-100 bg-blue-50 px-4 py-2.5 text-sm font-semibold text-blue-700"
                    >
                      <CheckCircle2 size={15} />
                      {skill}
                    </span>
                  ))}
                </div>
              </section>
            )}
          </div>

          {/* Right sidebar */}
          <aside className="space-y-6">
            <section className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
                <FileText size={24} />
              </div>

              <h3 className="mt-5 text-xl font-bold text-slate-900">
                Interested in this role?
              </h3>

              <p className="mt-3 text-sm leading-6 text-slate-500">
                Review the job requirements and apply through the company's
                application website.
              </p>

              <button
                onClick={handleApply}
                disabled={applying}
                className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-3.5 font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {applying ? "Processing..." : "Apply for this Position"}
                {!applying && <ExternalLink size={17} />}
              </button>

              <p className="mt-3 text-center text-xs text-slate-400">
                Your application activity will be tracked in ApplyUrJoB.
              </p>
            </section>

            <section className="rounded-2xl bg-gradient-to-br from-blue-600 to-indigo-700 p-6 text-white shadow-lg">
              <Sparkles size={25} />

              <h3 className="mt-4 text-xl font-bold">
                Keep your career moving
              </h3>

              <p className="mt-2 text-sm leading-6 text-blue-100">
                Explore more opportunities and find roles that match your
                career goals.
              </p>

              <Link
                to="/jobs"
                style={{ color: "#0f172a" }}
                className="mt-6 inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-semibold transition hover:bg-blue-50"
                >
  <span style={{ color: "#0f172a" }}>Explore More Jobs</span>
  <ArrowLeft
    size={16}
    className="rotate-180"
    style={{ color: "#0f172a" }}
  />
</Link>
            </section>
          </aside>
        </div>
      </main>
    </div>
  );
}

export default JobDetails;

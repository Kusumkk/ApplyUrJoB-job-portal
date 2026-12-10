
import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import {
  MapPin,
  Briefcase,
  ArrowRight,
  RefreshCw,
  ChevronLeft,
  ChevronRight,
  Clock3,
  IndianRupee,
  Search,
  Sparkles,
} from "lucide-react";

import SearchBar from "../components/SearchBar";

function Jobs() {
  const [jobs, setJobs] = useState([]);
  const [search, setSearch] = useState("");
  const [locationFilter, setLocationFilter] = useState("");
  const [employmentTypeFilter, setEmploymentTypeFilter] = useState("");
  const [sortBy, setSortBy] = useState("latest");
  const [currentPage, setCurrentPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const jobsPerPage = 6;

  const API_URL =
    import.meta.env.VITE_API_URL || "http://localhost:5000";

  // Initial jobs loading
  useEffect(() => {
    const controller = new AbortController();

    const loadJobs = async () => {
      try {
        setLoading(true);
        setError("");

        const token = localStorage.getItem("token");

        const response = await axios.get(`${API_URL}/api/jobs`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
          signal: controller.signal,
        });

        if (!controller.signal.aborted) {
          setJobs(response.data);
        }
      } catch (error) {
        if (!controller.signal.aborted) {
          console.error("Fetch Jobs Error:", error.response?.data || error);
          setError(error.response?.data?.message || "Unable to load jobs.");
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    };

    loadJobs();

    return () => controller.abort();
  }, [API_URL]);

  // Manual retry
  const fetchJobs = async () => {
    try {
      setLoading(true);
      setError("");

      const token = localStorage.getItem("token");

      const response = await axios.get(`${API_URL}/api/jobs`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setJobs(response.data);
    } catch (error) {
      console.error("Fetch Jobs Error:", error.response?.data || error);
      setError(error.response?.data?.message || "Unable to load jobs.");
    } finally {
      setLoading(false);
    }
  };

  const locations = useMemo(
    () =>
      [...new Set(jobs.map((job) => job.location).filter(Boolean))].sort(),
    [jobs]
  );

  const filteredJobs = useMemo(() => {
    const keyword = search.trim().toLowerCase();

    const result = jobs.filter((job) => {
      const matchesSearch =
        (job.title || "").toLowerCase().includes(keyword) ||
        (job.company || "").toLowerCase().includes(keyword) ||
        (job.location || "").toLowerCase().includes(keyword) ||
        (job.skills || []).some((skill) =>
          skill.toLowerCase().includes(keyword)
        );

      const matchesLocation =
        !locationFilter || job.location === locationFilter;

      const matchesEmployment =
        !employmentTypeFilter ||
        job.employmentType === employmentTypeFilter;

      return matchesSearch && matchesLocation && matchesEmployment;
    });

    result.sort((a, b) => {
      if (sortBy === "oldest") {
        return new Date(a.createdAt) - new Date(b.createdAt);
      }

      if (sortBy === "salary-high") {
        return (b.salary ?? -1) - (a.salary ?? -1);
      }

      if (sortBy === "salary-low") {
        return (a.salary ?? Infinity) - (b.salary ?? Infinity);
      }

      return new Date(b.createdAt) - new Date(a.createdAt);
    });

    return result;
  }, [jobs, search, locationFilter, employmentTypeFilter, sortBy]);

  const totalPages = Math.ceil(filteredJobs.length / jobsPerPage);

  const safeCurrentPage = Math.min(
    currentPage,
    Math.max(totalPages, 1)
  );

  const startIndex = (safeCurrentPage - 1) * jobsPerPage;

  const paginatedJobs = filteredJobs.slice(
    startIndex,
    startIndex + jobsPerPage
  );

  const clearFilters = () => {
    setSearch("");
    setLocationFilter("");
    setEmploymentTypeFilter("");
    setSortBy("latest");
    setCurrentPage(1);
  };

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Hero section */}
      <section className="relative overflow-hidden bg-slate-950 text-white">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute -top-24 -right-20 h-80 w-80 rounded-full bg-blue-500 blur-3xl" />
          <div className="absolute -bottom-32 left-10 h-80 w-80 rounded-full bg-indigo-500 blur-3xl" />
        </div>

        <div className="relative mx-auto max-w-7xl px-6 py-16 md:py-20">
          <div className="max-w-3xl animate-fade-in-up">
            <span className="inline-flex items-center gap-2 rounded-full border border-blue-400/30 bg-blue-400/10 px-4 py-2 text-sm font-medium text-blue-200">
              <Sparkles size={16} />
              Your next opportunity starts here
            </span>

            <h1 className="mt-6 text-4xl font-extrabold !text-white leading-tight tracking-tight md:text-6xl">
              Discover Jobs.
              <span className="block text-blue-400">
                Build Your Future.
              </span>
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-7 text-slate-300 md:text-lg">
              Explore opportunities, discover exciting companies, and find
              the role that matches your skills and ambitions.
            </p>

            <div className="mt-8 flex flex-wrap gap-3 text-sm text-slate-300">
              <span className="rounded-full bg-white/10 px-4 py-2">
                Find opportunities
              </span>
              <span className="rounded-full bg-white/10 px-4 py-2">
                Explore companies
              </span>
              <span className="rounded-full bg-white/10 px-4 py-2">
                Apply with confidence
              </span>
            </div>
          </div>
        </div>
      </section>

      <main className="mx-auto max-w-7xl px-6 py-12">
        {/* Search and filters */}
        <section className="-mt-20 relative z-10 rounded-2xl border border-slate-100 bg-white p-5 shadow-xl md:p-7">
          <div className="mb-5">
            <h2 className="text-xl font-bold text-slate-900">
              Find your perfect role
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Search and filter opportunities based on your preferences.
            </p>
          </div>

          <SearchBar
            search={search}
            setSearch={setSearch}
            locationFilter={locationFilter}
            setLocationFilter={setLocationFilter}
            employmentTypeFilter={employmentTypeFilter}
            setEmploymentTypeFilter={setEmploymentTypeFilter}
            sortBy={sortBy}
            setSortBy={setSortBy}
            locations={locations}
            onClear={clearFilters}
          />
        </section>

        {/* Results heading */}
        <section className="mb-7 mt-12 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <p className="mb-2 text-sm font-semibold uppercase tracking-wider text-blue-600">
              Career opportunities
            </p>
            <h2 className="text-2xl font-bold text-slate-900 md:text-3xl">
              Available Jobs
            </h2>
            <p className="mt-2 text-sm text-slate-500">
              Explore roles that match your career goals.
            </p>
          </div>

          <div className="inline-flex w-fit items-center gap-2 rounded-full border border-blue-100 bg-blue-50 px-4 py-2 text-sm font-semibold text-blue-700">
            <Briefcase size={16} />
            {filteredJobs.length} opportunities
          </div>
        </section>

        {/* Loading */}
        {loading ? (
          <div className="grid gap-6 md:grid-cols-2">
            {[1, 2, 3, 4, 5, 6].map((item) => (
              <div
                key={item}
                className="animate-pulse rounded-2xl border border-slate-100 bg-white p-6"
              >
                <div className="h-5 w-2/3 rounded bg-slate-200" />
                <div className="mt-4 h-4 w-1/3 rounded bg-slate-200" />
                <div className="mt-8 h-4 w-1/2 rounded bg-slate-200" />
                <div className="mt-4 h-20 rounded bg-slate-100" />
                <div className="mt-6 h-10 rounded bg-slate-200" />
              </div>
            ))}
          </div>
        ) : error ? (
          <div className="rounded-2xl border border-red-100 bg-white px-6 py-16 text-center shadow-sm">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-red-50 text-red-500">
              <RefreshCw size={25} />
            </div>

            <p className="mt-4 font-semibold text-red-600">{error}</p>

            <button
              onClick={fetchJobs}
              className="mt-5 inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 font-semibold text-white transition hover:bg-blue-700"
            >
              <RefreshCw size={17} />
              Try Again
            </button>
          </div>
        ) : filteredJobs.length === 0 ? (
          <div className="rounded-2xl border border-slate-100 bg-white px-6 py-20 text-center shadow-sm">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-50 text-blue-600">
              <Search size={28} />
            </div>

            <h2 className="mt-5 text-2xl font-bold text-slate-900">
              No Jobs Found
            </h2>

            <p className="mx-auto mt-2 max-w-md text-slate-500">
              We couldn't find any jobs matching your search. Try changing
              your keywords or filters.
            </p>

            <button
              onClick={clearFilters}
              className="mt-6 rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white transition hover:bg-blue-700"
            >
              Clear Filters
            </button>
          </div>
        ) : (
          <>
            {/* Job cards */}
            <div className="grid gap-6 md:grid-cols-2">
              {paginatedJobs.map((job) => (
                <article
                  key={job._id}
                  className="group flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-xl"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="min-w-0">
                      <h3 className="text-xl font-bold leading-snug text-slate-900 transition group-hover:text-blue-700">
                        {job.title}
                      </h3>

                      <p className="mt-2 font-semibold text-blue-600">
                        {job.company}
                      </p>
                    </div>

                    <span className="shrink-0 rounded-full bg-blue-50 px-3 py-1.5 text-xs font-semibold text-blue-700">
                      {job.employmentType || "Full-time"}
                    </span>
                  </div>

                  <div className="mt-6 flex flex-wrap gap-x-5 gap-y-3 text-sm text-slate-500">
                    <span className="inline-flex items-center gap-2">
                      <MapPin size={16} className="text-blue-500" />
                      {job.location || "Location not specified"}
                    </span>

                    <span className="inline-flex items-center gap-2">
                      <Briefcase size={16} className="text-blue-500" />
                      {job.experience || "Experience not specified"}
                    </span>
                  </div>

                  <div className="mt-5 flex items-center gap-2 text-sm font-bold text-slate-800">
                    <IndianRupee size={17} className="text-emerald-600" />
                    {job.salary != null
                      ? `${Number(job.salary).toLocaleString("en-IN")} / year`
                      : "Salary not disclosed"}
                  </div>

                  <p className="mt-5 flex-1 text-sm leading-7 text-slate-600 line-clamp-3">
                    {job.description}
                  </p>

                  {job.skills?.length > 0 && (
                    <div className="mt-5 flex flex-wrap gap-2">
                      {job.skills.slice(0, 5).map((skill, index) => (
                        <span
                          key={`${job._id}-${index}`}
                          className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-600"
                        >
                          {skill}
                        </span>
                      ))}

                      {job.skills.length > 5 && (
                        <span className="rounded-lg bg-blue-50 px-3 py-1.5 text-xs font-semibold text-blue-700">
                          +{job.skills.length - 5} more
                        </span>
                      )}
                    </div>
                  )}

                  <div className="mt-6 border-t border-slate-100 pt-5">
                    <div className="flex items-center justify-between gap-3">
                      <span className="inline-flex items-center gap-1.5 text-xs text-slate-400">
                        <Clock3 size={14} />
                        {job.createdAt
                          ? new Date(job.createdAt).toLocaleDateString("en-IN", {
                              day: "numeric",
                              month: "short",
                              year: "numeric",
                            })
                          : "Recently posted"}
                      </span>

                      <Link
                        to={`/jobs/${job._id}`}
                        className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
                      >
                        View Details
                        <ArrowRight
                          size={17}
                          className="transition-transform group-hover:translate-x-1"
                        />
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="mt-12 flex flex-wrap items-center justify-center gap-4">
                <button
                  onClick={() => setCurrentPage((page) => page - 1)}
                  disabled={currentPage === 1}
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-700 transition hover:border-blue-300 hover:text-blue-700 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <ChevronLeft size={18} />
                  Previous
                </button>

                <span className="rounded-xl bg-blue-50 px-5 py-3 text-sm font-semibold text-blue-700">
                  Page {safeCurrentPage} of {totalPages}
                </span>

                <button
                  onClick={() => setCurrentPage((page) => page + 1)}
                  disabled={safeCurrentPage === totalPages}
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-700 transition hover:border-blue-300 hover:text-blue-700 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  Next
                  <ChevronRight size={18} />
                </button>
              </div>
            )}
          </>
        )}
      </main>
    </div>
  );
}

export default Jobs;

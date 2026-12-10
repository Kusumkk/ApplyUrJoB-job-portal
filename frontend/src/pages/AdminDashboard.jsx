
import { useCallback, useEffect, useState } from "react";
import axios from "axios";
import toast from "react-hot-toast";
import { Link } from "react-router-dom";
import {
  BriefcaseBusiness,
  Eye,
  FileEdit,
  RefreshCw,
  Plus,
  ArrowRight,
} from "lucide-react";

function AdminDashboard() {
  const [stats, setStats] = useState({
    totalJobs: 0,
    publishedJobs: 0,
    draftJobs: 0,
    recentJobs: [],
  });

  const [loading, setLoading] = useState(true);

  const API_URL =
    import.meta.env.VITE_API_URL || "http://localhost:5000";

  const fetchStats = useCallback(async () => {
    try {
      const token = localStorage.getItem("token");

      const response = await axios.get(
        `${API_URL}/api/admin/stats`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setStats(response.data);
    } catch (error) {
      console.error("Dashboard Error:", error.response?.data || error);
      toast.error("Failed to load dashboard statistics");
    } finally {
      setLoading(false);
    }
  }, [API_URL]);

  useEffect(() => {
  const controller = new AbortController();

  const loadStats = async () => {
    try {
      const token = localStorage.getItem("token");

      const response = await axios.get(
        `${API_URL}/api/admin/stats`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
          signal: controller.signal,
        }
      );

      if (!controller.signal.aborted) {
        setStats(response.data);
      }
    } catch (error) {
      if (!controller.signal.aborted) {
        console.error("Dashboard Error:", error.response?.data || error);
        toast.error("Failed to load dashboard statistics");
      }
    } finally {
      if (!controller.signal.aborted) {
        setLoading(false);
      }
    }
  };

  loadStats();

  return () => controller.abort();
}, [API_URL]);

  const cards = [
    {
      title: "Total Jobs",
      value: stats.totalJobs,
      icon: BriefcaseBusiness,
      color: "text-blue-600",
      bg: "bg-blue-50",
    },
    {
      title: "Published Jobs",
      value: stats.publishedJobs,
      icon: Eye,
      color: "text-green-600",
      bg: "bg-green-50",
    },
    {
      title: "Draft Jobs",
      value: stats.draftJobs,
      icon: FileEdit,
      color: "text-orange-600",
      bg: "bg-orange-50",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-100 p-6 md:p-10">
      <div className="max-w-7xl mx-auto space-y-8">

        {/* Header */}
        <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-4">
          <div>
            <h1 className="text-3xl font-bold text-gray-800">
              Admin Dashboard
            </h1>

            <p className="text-gray-500 mt-2">
              Welcome to your ApplyUrJoB administration panel.
            </p>
          </div>

          <div className="flex gap-3">
            <button
              
              onClick={() => {
                  setLoading(true);
                  fetchStats();
        }}
              disabled={loading}
              className="flex items-center gap-2 border bg-white px-4 py-3 rounded-lg hover:bg-gray-50"
            >
              <RefreshCw size={18} />
              Refresh
            </button>

            <Link
              to="/create-job"
              className="flex items-center gap-2 bg-blue-600 text-white px-5 py-3 rounded-lg hover:bg-blue-700"
            >
              <Plus size={18} />
              Add Job
            </Link>
          </div>
        </div>

        {/* Statistics */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {cards.map((card) => {
            const Icon = card.icon;

            return (
              <div
                key={card.title}
                className="bg-white p-6 rounded-xl shadow-sm"
              >
                <div className="flex justify-between items-center">
                  <div>
                    <p className="text-gray-500">
                      {card.title}
                    </p>

                    <h2 className="text-4xl font-bold mt-3 text-gray-800">
                      {loading ? "..." : card.value}
                    </h2>
                  </div>

                  <div className={`${card.bg} ${card.color} p-4 rounded-xl`}>
                    <Icon size={28} />
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Recent Jobs */}
        <div className="bg-white rounded-xl shadow-sm overflow-hidden">
          <div className="flex justify-between items-center p-6 border-b">
            <div>
              <h2 className="text-xl font-bold text-gray-800">
                Recently Added Jobs
              </h2>

              <p className="text-gray-500 text-sm mt-1">
                Your latest job listings.
              </p>
            </div>

            <Link
              to="/admin-jobs"
              className="flex items-center gap-2 text-blue-600 hover:text-blue-800 font-medium"
            >
              Manage Jobs
              <ArrowRight size={17} />
            </Link>
          </div>

          {loading ? (
            <div className="p-8 text-center text-gray-500">
              Loading recent jobs...
            </div>
          ) : stats.recentJobs.length === 0 ? (
            <div className="p-8 text-center text-gray-500">
              No jobs have been added yet.
            </div>
          ) : (
            <div className="divide-y">
              {stats.recentJobs.map((job) => (
                <div
                  key={job._id}
                  className="p-5 flex flex-col sm:flex-row sm:justify-between sm:items-center gap-3 hover:bg-gray-50"
                >
                  <div>
                    <h3 className="font-semibold text-gray-800">
                      {job.title}
                    </h3>

                    <p className="text-sm text-gray-500 mt-1">
                      {job.company} · {job.location}
                    </p>

                    <p className="text-xs text-gray-400 mt-2">
                      {job.createdAt
                        ? new Date(job.createdAt).toLocaleDateString("en-IN")
                        : ""}
                    </p>
                  </div>

                  <span
                    className={`px-3 py-1 rounded-full text-sm w-fit ${
                      job.status === "published"
                        ? "bg-green-100 text-green-700"
                        : "bg-orange-100 text-orange-700"
                    }`}
                  >
                    {job.status}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Link
            to="/admin-jobs"
            className="bg-white rounded-xl shadow-sm p-6 hover:shadow-md transition"
          >
            <BriefcaseBusiness className="text-blue-600 mb-4" size={30} />

            <h3 className="text-lg font-bold">
              Manage Job Listings
            </h3>

            <p className="text-gray-500 mt-2">
              Edit, publish, unpublish and delete jobs.
            </p>
          </Link>

          <Link
            to="/create-job"
            className="bg-white rounded-xl shadow-sm p-6 hover:shadow-md transition"
          >
            <Plus className="text-green-600 mb-4" size={30} />

            <h3 className="text-lg font-bold">
              Create New Job
            </h3>

            <p className="text-gray-500 mt-2">
              Add a new company opportunity to ApplyUrJoB.
            </p>
          </Link>
        </div>

      </div>
    </div>
  );
}

export default AdminDashboard;

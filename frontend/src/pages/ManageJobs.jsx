

import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import toast from "react-hot-toast";
import {
  Plus,
  Pencil,
  Trash2,
  Eye,
  EyeOff,
  RefreshCw,
} from "lucide-react";

import DashboardLayout from "../layouts/DashboardLayout";

function ManageJobs() {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [actionId, setActionId] = useState(null);

  const API_URL =
    import.meta.env.VITE_API_URL || "http://localhost:5000";

  // Initial jobs loading
  useEffect(() => {
    const controller = new AbortController();

    const loadJobs = async () => {
      try {
        setLoading(true);

        const token = localStorage.getItem("token");

        const response = await axios.get(
          `${API_URL}/api/admin/jobs`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
            signal: controller.signal,
          }
        );

        if (!controller.signal.aborted) {
          setJobs(response.data);
        }
      } catch (error) {
        if (!controller.signal.aborted) {
          console.error("Fetch Jobs Error:", error.response?.data || error);
          toast.error(
            error.response?.data?.message || "Failed to load jobs"
          );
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

  // Manual refresh
  const getJobs = async () => {
    try {
      setLoading(true);

      const token = localStorage.getItem("token");

      const response = await axios.get(
        `${API_URL}/api/admin/jobs`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setJobs(response.data);
    } catch (error) {
      console.error("Fetch Jobs Error:", error.response?.data || error);
      toast.error(
        error.response?.data?.message || "Failed to load jobs"
      );
    } finally {
      setLoading(false);
    }
  };

  const togglePublish = async (id) => {
    try {
      setActionId(id);

      const token = localStorage.getItem("token");

      await axios.patch(
        `${API_URL}/api/admin/jobs/${id}/publish`,
        {},
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      toast.success("Job status updated");
      await getJobs();
    } catch (error) {
      console.error("Publish Error:", error.response?.data || error);
      toast.error(
        error.response?.data?.message || "Failed to update job"
      );
    } finally {
      setActionId(null);
    }
  };

  const deleteJob = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this job?"
    );

    if (!confirmed) return;

    try {
      setActionId(id);

      const token = localStorage.getItem("token");

      await axios.delete(
        `${API_URL}/api/admin/jobs/${id}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      toast.success("Job deleted successfully");
      await getJobs();
    } catch (error) {
      console.error("Delete Error:", error.response?.data || error);
      toast.error(
        error.response?.data?.message || "Failed to delete job"
      );
    } finally {
      setActionId(null);
    }
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">

        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-gray-800">
              Manage Jobs
            </h1>
            <p className="text-gray-500 mt-2">
              Create, edit, publish and manage job opportunities.
            </p>
          </div>

          <Link
            to="/create-job"
            className="inline-flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-5 py-3 rounded-lg transition"
          >
            <Plus size={18} />
            Add New Job
          </Link>
        </div>

        {/* Job count */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="bg-white rounded-xl shadow p-5">
            <p className="text-gray-500">Total Jobs</p>
            <h2 className="text-3xl font-bold mt-2">
              {jobs.length}
            </h2>
          </div>

          <div className="bg-white rounded-xl shadow p-5">
            <p className="text-gray-500">Published Jobs</p>
            <h2 className="text-3xl font-bold text-green-600 mt-2">
              {jobs.filter((job) => job.status === "published").length}
            </h2>
          </div>

          <div className="bg-white rounded-xl shadow p-5">
            <p className="text-gray-500">Draft Jobs</p>
            <h2 className="text-3xl font-bold text-orange-500 mt-2">
              {jobs.filter((job) => job.status === "draft").length}
            </h2>
          </div>
        </div>

        {/* Jobs table */}
        <div className="bg-white rounded-xl shadow overflow-hidden">

          <div className="flex justify-between items-center p-5 border-b">
            <h2 className="text-xl font-semibold">
              All Job Listings
            </h2>

            <button
              onClick={getJobs}
              className="flex items-center gap-2 text-blue-600 hover:text-blue-800"
            >
              <RefreshCw size={17} />
              Refresh
            </button>
          </div>

          {loading ? (
            <div className="p-10 text-center text-gray-500">
              Loading jobs...
            </div>
          ) : jobs.length === 0 ? (
            <div className="p-10 text-center">
              <h3 className="text-lg font-semibold text-gray-700">
                No jobs found
              </h3>
              <p className="text-gray-500 mt-2">
                Start by adding your first job listing.
              </p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead className="bg-gray-50 text-gray-600">
                  <tr>
                    <th className="p-4">Job Title</th>
                    <th className="p-4">Company</th>
                    <th className="p-4">Location</th>
                    <th className="p-4">Status</th>
                    <th className="p-4">Actions</th>
                  </tr>
                </thead>

                <tbody>
                  {jobs.map((job) => (
                    <tr
                      key={job._id}
                      className="border-t hover:bg-gray-50"
                    >
                      <td className="p-4 font-medium">
                        {job.title}
                      </td>

                      <td className="p-4">
                        {job.company}
                      </td>

                      <td className="p-4">
                        {job.location}
                      </td>

                      <td className="p-4">
                        <span
                          className={`px-3 py-1 rounded-full text-sm ${
                            job.status === "published"
                              ? "bg-green-100 text-green-700"
                              : "bg-orange-100 text-orange-700"
                          }`}
                        >
                          {job.status}
                        </span>
                      </td>

                      <td className="p-4">
                        <div className="flex items-center gap-3">

                          <button
                            onClick={() => togglePublish(job._id)}
                            disabled={actionId === job._id}
                            title={
                              job.status === "published"
                                ? "Unpublish"
                                : "Publish"
                            }
                            className="text-blue-600 hover:text-blue-800 disabled:opacity-50"
                          >
                            {job.status === "published" ? (
                              <EyeOff size={19} />
                            ) : (
                              <Eye size={19} />
                            )}
                          </button>

                          <Link
                            to={`/admin-jobs/${job._id}/edit`}
                            title="Edit job"
                            className="text-orange-500 hover:text-orange-700"
                          >
                            <Pencil size={19} />
                          </Link>

                          <button
                            onClick={() => deleteJob(job._id)}
                            disabled={actionId === job._id}
                            title="Delete job"
                            className="text-red-500 hover:text-red-700 disabled:opacity-50"
                          >
                            <Trash2 size={19} />
                          </button>

                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </DashboardLayout>
  );
}

export default ManageJobs;

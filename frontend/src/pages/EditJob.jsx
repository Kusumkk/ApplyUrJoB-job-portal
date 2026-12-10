
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";
import toast from "react-hot-toast";

import Card from "../components/ui/Card";
import Button from "../components/ui/Button";
import DashboardLayout from "../layouts/DashboardLayout";

const initialFormData = {
  title: "",
  company: "",
  location: "",
  salary: "",
  skills: "",
  description: "",
  employmentType: "Full-time",
  experience: "",
  eligibility: "",
  applicationUrl: "",
  status: "draft",
};

function EditJob() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [formData, setFormData] = useState(initialFormData);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const API_URL =
    import.meta.env.VITE_API_URL || "http://localhost:5000";

  useEffect(() => {
    const fetchJob = async () => {
      try {
        const token = localStorage.getItem("token");

        const response = await axios.get(
          `${API_URL}/api/admin/jobs`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        const job = response.data.find(
          (item) => item._id === id
        );

        if (!job) {
          toast.error("Job not found");
          navigate("/admin-jobs");
          return;
        }

        setFormData({
          title: job.title || "",
          company: job.company || "",
          location: job.location || "",
          salary: job.salary ?? "",
          skills: Array.isArray(job.skills)
            ? job.skills.join(", ")
            : "",
          description: job.description || "",
          employmentType: job.employmentType || "Full-time",
          experience: job.experience || "",
          eligibility: job.eligibility || "",
          applicationUrl: job.applicationUrl || "",
          status: job.status || "draft",
        });
      } catch (error) {
        console.error("Fetch Job Error:", error.response?.data || error);
        toast.error("Failed to load job details");
      } finally {
        setLoading(false);
      }
    };

    fetchJob();
  }, [id, navigate, API_URL]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const updateJob = async (e) => {
    e.preventDefault();

    try {
      setSaving(true);

      const token = localStorage.getItem("token");

      const payload = {
        ...formData,
        salary: formData.salary === ""
          ? null
          : Number(formData.salary),
        skills: formData.skills
          .split(",")
          .map((skill) => skill.trim())
          .filter(Boolean),
      };

      await axios.put(
        `${API_URL}/api/admin/jobs/${id}`,
        payload,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      toast.success("Job updated successfully!");
      navigate("/admin-jobs");
    } catch (error) {
      console.error("Update Job Error:", error.response?.data || error);

      toast.error(
        error.response?.data?.message || "Failed to update job"
      );
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <DashboardLayout>
        <p className="p-8 text-center">Loading job details...</p>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      <Card>
        <div className="max-w-3xl mx-auto">

          <h1 className="text-3xl font-bold mb-2">
            Edit Job
          </h1>

          <p className="text-gray-500 mb-8">
            Update the job listing details.
          </p>

          <form onSubmit={updateJob} className="space-y-5">

            {[
              { name: "title", label: "Job Title" },
              { name: "company", label: "Company Name" },
              { name: "location", label: "Location" },
            ].map((field) => (
              <div key={field.name}>
                <label className="block font-medium mb-2">
                  {field.label} *
                </label>
                <input
                  name={field.name}
                  value={formData[field.name]}
                  onChange={handleChange}
                  required
                  className="w-full border rounded-xl px-4 py-3"
                />
              </div>
            ))}

            <div>
              <label className="block font-medium mb-2">
                Annual Salary (INR)
              </label>
              <input
                type="number"
                min="0"
                name="salary"
                value={formData.salary}
                onChange={handleChange}
                className="w-full border rounded-xl px-4 py-3"
              />
            </div>

            <div>
              <label className="block font-medium mb-2">
                Employment Type
              </label>
              <select
                name="employmentType"
                value={formData.employmentType}
                onChange={handleChange}
                className="w-full border rounded-xl px-4 py-3"
              >
                <option value="Full-time">Full-time</option>
                <option value="Part-time">Part-time</option>
                <option value="Internship">Internship</option>
                <option value="Contract">Contract</option>
              </select>
            </div>

            <div>
              <label className="block font-medium mb-2">
                Experience
              </label>
              <input
                name="experience"
                value={formData.experience}
                onChange={handleChange}
                placeholder="e.g. Fresher / 0-2 Years"
                className="w-full border rounded-xl px-4 py-3"
              />
            </div>

            <div>
              <label className="block font-medium mb-2">
                Eligibility
              </label>
              <textarea
                name="eligibility"
                rows="3"
                value={formData.eligibility}
                onChange={handleChange}
                className="w-full border rounded-xl px-4 py-3"
              />
            </div>

            <div>
              <label className="block font-medium mb-2">
                Required Skills
              </label>
              <input
                name="skills"
                value={formData.skills}
                onChange={handleChange}
                placeholder="React, Node.js, MongoDB"
                className="w-full border rounded-xl px-4 py-3"
              />
            </div>

            <div>
              <label className="block font-medium mb-2">
                Job Description *
              </label>
              <textarea
                name="description"
                rows="7"
                value={formData.description}
                onChange={handleChange}
                required
                className="w-full border rounded-xl px-4 py-3"
              />
            </div>

            <div>
              <label className="block font-medium mb-2">
                Company Application URL *
              </label>
              <input
                type="url"
                name="applicationUrl"
                value={formData.applicationUrl}
                onChange={handleChange}
                required
                className="w-full border rounded-xl px-4 py-3"
              />
            </div>

            <div>
              <label className="block font-medium mb-2">
                Job Status
              </label>
              <select
                name="status"
                value={formData.status}
                onChange={handleChange}
                className="w-full border rounded-xl px-4 py-3"
              >
                <option value="draft">Draft</option>
                <option value="published">Published</option>
              </select>
            </div>

            <div className="flex gap-3">
              <Button
                type="submit"
                disabled={saving}
                className="flex-1"
              >
                {saving ? "Updating..." : "Save Changes"}
              </Button>

              <button
                type="button"
                onClick={() => navigate("/admin-jobs")}
                className="px-5 py-3 rounded-lg border hover:bg-gray-100"
              >
                Cancel
              </button>
            </div>

          </form>
        </div>
      </Card>
    </DashboardLayout>
  );
}

export default EditJob;


import { useState } from "react";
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

function CreateJob() {
  const [formData, setFormData] = useState(initialFormData);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const createJob = async (e) => {
    e.preventDefault();

    const token = localStorage.getItem("token");

    if (!token) {
      toast.error("Please login first");
      return;
    }

    try {
      setLoading(true);

      const payload = {
        ...formData,
        salary: formData.salary.trim()
          ? Number(formData.salary)
          : null,
        skills: formData.skills
          .split(",")
          .map((skill) => skill.trim())
          .filter(Boolean),
      };

      const API_URL =
        import.meta.env.VITE_API_URL || "http://localhost:5000";

      await axios.post(
        `${API_URL}/api/admin/jobs`,
        payload,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      toast.success(
        formData.status === "published"
          ? "Job published successfully!"
          : "Job saved as draft!"
      );

      setFormData(initialFormData);
    } catch (error) {
      console.error("Create Job Error:", error.response?.data || error);

      toast.error(
        error.response?.data?.message || "Failed to create job"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <DashboardLayout>
      <Card>
        <div className="max-w-3xl mx-auto">

          <h1 className="text-3xl font-bold mb-2">
            Add New Job
          </h1>

          <p className="text-gray-500 mb-8">
            Create and publish a job opportunity on ApplyUrJoB.
          </p>

          <form onSubmit={createJob} className="space-y-5">

            {/* Job Title */}
            <div>
              <label className="block font-medium mb-2">
                Job Title *
              </label>
              <input
                name="title"
                placeholder="e.g. Full Stack Developer"
                value={formData.title}
                onChange={handleChange}
                className="w-full border rounded-xl px-4 py-3"
                required
              />
            </div>

            {/* Company */}
            <div>
              <label className="block font-medium mb-2">
                Company Name *
              </label>
              <input
                name="company"
                placeholder="Company name"
                value={formData.company}
                onChange={handleChange}
                className="w-full border rounded-xl px-4 py-3"
                required
              />
            </div>

            {/* Location */}
            <div>
              <label className="block font-medium mb-2">
                Job Location *
              </label>
              <input
                name="location"
                placeholder="e.g. Hyderabad / Remote"
                value={formData.location}
                onChange={handleChange}
                className="w-full border rounded-xl px-4 py-3"
                required
              />
            </div>

            {/* Salary */}
            <div>
              <label className="block font-medium mb-2">
                Annual Salary (INR)
              </label>
              <input
                type="number"
                name="salary"
                min="0"
                placeholder="e.g. 600000"
                value={formData.salary}
                onChange={handleChange}
                className="w-full border rounded-xl px-4 py-3"
              />
            </div>

            {/* Employment Type */}
            <div>
              <label className="block font-medium mb-2">
                Employment Type *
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

            {/* Experience */}
            <div>
              <label className="block font-medium mb-2">
                Experience Required
              </label>
              <input
                name="experience"
                placeholder="e.g. Fresher / 0-2 Years"
                value={formData.experience}
                onChange={handleChange}
                className="w-full border rounded-xl px-4 py-3"
              />
            </div>

            {/* Eligibility */}
            <div>
              <label className="block font-medium mb-2">
                Eligibility
              </label>
              <textarea
                name="eligibility"
                rows="3"
                placeholder="e.g. B.Tech graduates, 2026 batch..."
                value={formData.eligibility}
                onChange={handleChange}
                className="w-full border rounded-xl px-4 py-3"
              />
            </div>

            {/* Skills */}
            <div>
              <label className="block font-medium mb-2">
                Required Skills
              </label>
              <input
                name="skills"
                placeholder="React, Node.js, MongoDB"
                value={formData.skills}
                onChange={handleChange}
                className="w-full border rounded-xl px-4 py-3"
              />
              <p className="text-sm text-gray-500 mt-1">
                Separate skills using commas.
              </p>
            </div>

            {/* Job Description */}
            <div>
              <label className="block font-medium mb-2">
                Job Description *
              </label>
              <textarea
                name="description"
                rows="7"
                placeholder="Enter complete job description..."
                value={formData.description}
                onChange={handleChange}
                className="w-full border rounded-xl px-4 py-3"
                required
              />
            </div>

            {/* External Application URL */}
            <div>
              <label className="block font-medium mb-2">
                Company Application URL *
              </label>
              <input
                type="url"
                name="applicationUrl"
                placeholder="https://company.com/careers/apply"
                value={formData.applicationUrl}
                onChange={handleChange}
                className="w-full border rounded-xl px-4 py-3"
                required
              />
              <p className="text-sm text-gray-500 mt-1">
                Users will be redirected to this company's application page.
              </p>
            </div>

            {/* Publishing Status */}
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
                <option value="draft">Save as Draft</option>
                <option value="published">Publish Job</option>
              </select>
            </div>

            <Button
              type="submit"
              className="w-full"
              disabled={loading}
            >
              {loading
                ? "Saving..."
                : formData.status === "published"
                ? "Publish Job"
                : "Save Draft"}
            </Button>

          </form>
        </div>
      </Card>
    </DashboardLayout>
  );
}

export default CreateJob;

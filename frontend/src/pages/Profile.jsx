import { useEffect, useState } from "react";
import axios from "axios";
import toast from "react-hot-toast";
import {
  User,
  Mail,
  Shield,
  Save,
  Lock,
  RefreshCw,
  Eye,
  EyeOff,
  BriefcaseBusiness,
  CheckCircle2,
  KeyRound,
} from "lucide-react";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

function Profile() {
  const token = localStorage.getItem("token");

  const [profile, setProfile] = useState({
    name: "",
    email: "",
    role: "",
  });

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [passwordData, setPasswordData] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });

  const [showPasswords, setShowPasswords] = useState({
    current: false,
    new: false,
    confirm: false,
  }); useEffect(() => {
  const controller = new AbortController();

  const loadProfile = async () => {
    try {
      const response = await axios.get(
        `${API_URL}/api/auth/profile`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
          signal: controller.signal,
        }
      );

      if (!controller.signal.aborted) {
        setProfile({
          name: response.data.user.name,
          email: response.data.user.email,
          role: response.data.user.role,
        });
      }
    } catch (error) {
      if (!controller.signal.aborted) {
        toast.error(
          error.response?.data?.message || "Failed to load profile"
        );
      }
    } finally {
      if (!controller.signal.aborted) {
        setLoading(false);
      }
    }
  };

  loadProfile();

  return () => controller.abort();
}, [token]);

  const handleProfileUpdate = async (e) => {
    e.preventDefault();

    try {
      setSaving(true);

      const response = await axios.put(
        `${API_URL}/api/auth/profile`,
        {
          name: profile.name,
          email: profile.email,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const updatedUser = response.data.user;

      setProfile({
        name: updatedUser.name,
        email: updatedUser.email,
        role: updatedUser.role,
      });

      const storedUser = JSON.parse(
        localStorage.getItem("user") || "{}"
      );

      localStorage.setItem(
        "user",
        JSON.stringify({
          ...storedUser,
          name: updatedUser.name,
          email: updatedUser.email,
          role: updatedUser.role,
        })
      );

      toast.success("Profile updated successfully");
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Profile update failed"
      );
    } finally {
      setSaving(false);
    }
  };

  const handlePasswordChange = async (e) => {
    e.preventDefault();

    if (passwordData.newPassword !== passwordData.confirmPassword) {
      return toast.error("New passwords do not match");
    }

    if (passwordData.newPassword.length < 6) {
      return toast.error("Password must be at least 6 characters");
    }

    try {
      setSaving(true);

      const response = await axios.put(
        `${API_URL}/api/auth/change-password`,
        {
          currentPassword: passwordData.currentPassword,
          newPassword: passwordData.newPassword,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      toast.success(response.data.message);

      setPasswordData({
        currentPassword: "",
        newPassword: "",
        confirmPassword: "",
      });
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Password change failed"
      );
    } finally {
      setSaving(false);
    }
  };

  const togglePassword = (field) => {
    setShowPasswords((previous) => ({
      ...previous,
      [field]: !previous[field],
    }));
  };

  const getInitials = (name) => {
    return (name || "User")
      .trim()
      .split(/\s+/)
      .slice(0, 2)
      .map((part) => part[0])
      .join("")
      .toUpperCase();
  };

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-50">
        <RefreshCw className="animate-spin text-blue-600" size={32} />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50">

      {/* Page Header */}
      <section className="bg-slate-950 text-white">
        <div className="mx-auto max-w-6xl px-6 py-12 md:py-14">
          <div className="flex items-center gap-3 text-blue-300">
            <BriefcaseBusiness size={19} />
            <span className="text-sm font-semibold tracking-wide">
              ApplyUrJoB Account
            </span>
          </div>

          <h1 className="mt-5 text-3xl font-extrabold !text-white md:text-4xl">
            My Profile
          </h1>

          <p className="mt-3 text-slate-300">
            Manage your personal information and account security.
          </p>
        </div>
      </section>

      <main className="mx-auto max-w-6xl px-6 py-10">

        {/* Profile Summary */}
        <section className="mb-8 rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
            <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-600 to-indigo-700 text-2xl font-bold text-white shadow-lg shadow-blue-600/20">
              {getInitials(profile.name)}
            </div>

            <div className="min-w-0 flex-1">
              <h2 className="text-2xl font-bold text-slate-900">
                {profile.name}
              </h2>

              <p className="mt-1 break-all text-slate-500">
                {profile.email}
              </p>
            </div>
            <div className="hidden items-center gap-2 text-sm font-medium text-emerald-600 sm:flex">
              <CheckCircle2 size={18} />
              Account Active
            </div>
          </div>
        </section>

        <div className="grid gap-8 lg:grid-cols-2">

          {/* Personal Information */}
          <section className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm md:p-8">
            <div className="mb-7 flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                <User size={23} />
              </div>

              <div>
                <h2 className="text-xl font-bold text-slate-900">
                  Personal Information
                </h2>
                <p className="mt-1 text-sm text-slate-500">
                  Update your account details.
                </p>
              </div>
            </div>

            <form onSubmit={handleProfileUpdate} className="space-y-5">

              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700">
                  Full Name
                </label>

                <div className="relative">
                  <User
                    size={18}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                  />

                  <input
                    type="text"
                    value={profile.name}
                    onChange={(e) =>
                      setProfile({ ...profile, name: e.target.value })
                    }
                    required
                    autoComplete="name"
                    className="w-full rounded-xl border border-slate-200 bg-white py-3.5 pl-11 pr-4 text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10"
                  />
                </div>
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700">
                  Email Address
                </label>

                <div className="relative">
                  <Mail
                    size={18}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                  />

                  <input
                    type="email"
                    value={profile.email}
                    onChange={(e) =>
                      setProfile({ ...profile, email: e.target.value })
                    }
                    required
                    autoComplete="email"
                    className="w-full rounded-xl border border-slate-200 bg-white py-3.5 pl-11 pr-4 text-slate-900 outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10"
                  />
                </div>
              </div>
              <button
                type="submit"
                disabled={saving}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-6 py-3.5 font-semibold text-white shadow-lg shadow-blue-600/15 transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60">
                <Save size={18} />
                {saving ? "Saving Changes..." : "Save Changes"}
              </button>
            </form>
          </section>

          {/* Change Password */}
          <section className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm md:p-8">
            <div className="mb-7 flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
                <KeyRound size={23} />
              </div>

              <div>
                <h2 className="text-xl font-bold text-slate-900">
                  Change Password
                </h2>
                <p className="mt-1 text-sm text-slate-500">
                  Keep your account secure.
                </p>
              </div>
            </div>

            <form onSubmit={handlePasswordChange} className="space-y-5">

              {[
                {
                  key: "currentPassword",
                  label: "Current Password",
                  placeholder: "Enter current password",
                  field: "current",
                  autoComplete: "current-password",
                },
                {
                  key: "newPassword",
                  label: "New Password",
                  placeholder: "Enter new password",
                  field: "new",
                  autoComplete: "new-password",
                },
                {
                  key: "confirmPassword",
                  label: "Confirm New Password",
                  placeholder: "Confirm new password",
                  field: "confirm",
                  autoComplete: "new-password",
                },
              ].map((item) => (
                <div key={item.key}>
                  <label className="mb-2 block text-sm font-semibold text-slate-700">
                    {item.label}
                  </label>

                  <div className="relative">
                    <Lock
                      size={18}
                      className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                    />

                    <input
                      type={showPasswords[item.field] ? "text" : "password"}
                      value={passwordData[item.key]}
                      onChange={(e) =>
                        setPasswordData({
                          ...passwordData,
                          [item.key]: e.target.value,
                        })
                      }
                      placeholder={item.placeholder}
                      required
                      minLength={item.key === "currentPassword" ? undefined : 6}
                      autoComplete={item.autoComplete}
                      className="w-full rounded-xl border border-slate-200 bg-white py-3.5 pl-11 pr-12 text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10"
                    />

                    <button
                      type="button"
                      onClick={() => togglePassword(item.field)}
                      className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 transition hover:text-indigo-600"
                      aria-label={
                        showPasswords[item.field]
                          ? "Hide password"
                          : "Show password"
                      }
                    >
                      {showPasswords[item.field] ? (
                        <EyeOff size={19} />
                      ) : (
                        <Eye size={19} />
                      )}
                    </button>
                  </div>
                </div>
              ))}

              <p className="text-xs leading-5 text-slate-400">
                Your new password must contain at least 6 characters.
              </p>

              <button
                type="submit"
                disabled={saving}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-indigo-600 px-6 py-3.5 font-semibold text-white shadow-lg shadow-indigo-600/15 transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-60"
              >
                <Lock size={18} />
                {saving ? "Updating Password..." : "Update Password"}
              </button>
            </form>
          </section>
        </div>

        {/* Security footer */}
        <div className="mt-8 flex items-center justify-center gap-2 text-sm text-slate-400">
          <Shield size={17} className="text-emerald-600" />
          Keep your account credentials private and secure.
        </div>
      </main>
    </div>
  );
}

export default Profile;

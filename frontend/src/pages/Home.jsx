
import { Link } from "react-router-dom";
import {
  Briefcase,
  Users,
  Search,
  ArrowRight,
  Building2,
  CheckCircle,
  Sparkles,
  TrendingUp,
  ShieldCheck,
  Target,
  Rocket,
  Zap,
} from "lucide-react";

function Home() {
  return (
    <div className="bg-slate-50 min-h-screen overflow-hidden">

      {/* HERO SECTION */}
      <section className="relative bg-white">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-white to-indigo-50 opacity-80" />

        <div className="absolute top-10 right-0 w-72 h-72 bg-blue-200/30 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-72 h-72 bg-indigo-200/20 rounded-full blur-3xl" />

        <div className="relative max-w-7xl mx-auto px-5 sm:px-8 py-20 md:py-28">
          <div className="grid lg:grid-cols-2 gap-16 items-center">

            {/* LEFT CONTENT */}
            <div className="animate-fade-in-up">

              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-100 text-blue-700 text-sm font-bold mb-7">
                <Sparkles size={16} />
                Your Career Starts Here
              </div>

              <h1 className="text-5xl sm:text-6xl lg:text-7xl font-extrabold leading-[1.1] tracking-tight text-slate-900">
                Find Your
                <span className="block gradient-text">
                  Dream Job.
                </span>
                Build Your Future.
              </h1>

              <p className="text-slate-600 text-lg sm:text-xl leading-relaxed mt-7 max-w-xl">
                Discover exciting career opportunities, explore
                companies and take the next step toward your
                professional goals with ApplyUrJoB.
              </p>

              {/* SEARCH CTA */}
              <Link
                to="/jobs"
                className="mt-9 flex items-center justify-between gap-4 max-w-xl bg-white border border-slate-200 rounded-2xl p-3 shadow-xl shadow-blue-100/60 hover:shadow-2xl hover:border-blue-300 transition-all duration-300 group"
              >
                <div className="flex items-center gap-3 px-3 min-w-0">
                  <div className="w-11 h-11 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
                    <Search size={22} />
                  </div>

                  <div className="min-w-0">
                    <p className="font-bold text-slate-800 text-sm sm:text-base">
                      Find your next opportunity
                    </p>
                    <p className="text-xs sm:text-sm text-slate-400 mt-1">
                      Explore available jobs
                    </p>
                  </div>
                </div>

                <div className="bg-blue-600 text-white p-4 rounded-xl group-hover:bg-blue-700 group-hover:translate-x-1 transition-all shrink-0">
                  <ArrowRight size={21} />
                </div>
              </Link>

              <div className="flex flex-wrap gap-x-6 gap-y-3 mt-8 text-sm font-medium text-slate-600">
                <span className="flex items-center gap-2">
                  <CheckCircle size={17} className="text-green-600" />
                  Easy Job Discovery
                </span>

                <span className="flex items-center gap-2">
                  <CheckCircle size={17} className="text-green-600" />
                  Direct Applications
                </span>

                <span className="flex items-center gap-2">
                  <CheckCircle size={17} className="text-green-600" />
                  Track Applications
                </span>
              </div>

              <div className="mt-10">
                <Link
                  to="/register"
                  className="inline-flex items-center gap-2 text-blue-700 font-bold hover:gap-3 transition-all"
                >
                  Create your free account
                  <ArrowRight size={18} />
                </Link>
              </div>
            </div>

            {/* RIGHT VISUAL */}
            <div className="relative hidden sm:block">

              <div className="absolute -inset-5 bg-gradient-to-br from-blue-200/40 to-indigo-200/40 rounded-[3rem] blur-2xl" />

              <div className="relative bg-white rounded-[2rem] border border-slate-200 shadow-2xl shadow-blue-200/40 p-7 sm:p-9">

                <div className="flex items-center justify-between mb-8">
                  <div>
                    <p className="text-sm text-slate-400 font-semibold">
                      CAREER OPPORTUNITIES
                    </p>
                    <h2 className="text-2xl font-extrabold text-slate-900 mt-1">
                      Your next chapter.
                    </h2>
                  </div>

                  <div className="w-12 h-12 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center">
                    <Rocket size={25} />
                  </div>
                </div>

                <div className="space-y-4">

                  <div className="p-5 rounded-2xl bg-blue-50 border border-blue-100">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-xl bg-white flex items-center justify-center text-blue-600 shadow-sm">
                        <Briefcase size={23} />
                      </div>

                      <div>
                        <h3 className="font-bold text-slate-900">
                          Discover Jobs
                        </h3>
                        <p className="text-sm text-slate-500 mt-1">
                          Explore exciting career paths.
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="p-5 rounded-2xl bg-indigo-50 border border-indigo-100">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-xl bg-white flex items-center justify-center text-indigo-600 shadow-sm">
                        <Building2 size={23} />
                      </div>

                      <div>
                        <h3 className="font-bold text-slate-900">
                          Explore Companies
                        </h3>
                        <p className="text-sm text-slate-500 mt-1">
                          Find organizations that inspire you.
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="p-5 rounded-2xl bg-green-50 border border-green-100">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-xl bg-white flex items-center justify-center text-green-600 shadow-sm">
                        <TrendingUp size={23} />
                      </div>

                      <div>
                        <h3 className="font-bold text-slate-900">
                          Grow Your Career
                        </h3>
                        <p className="text-sm text-slate-500 mt-1">
                          Take the next step with confidence.
                        </p>
                      </div>
                    </div>
                  </div>

                </div>

                <div className="mt-7 p-5 rounded-2xl bg-slate-900 text-white">
                  <div className="flex items-center gap-3">
                    <Sparkles className="text-yellow-400" size={21} />
                    <p className="font-semibold">
                      Your future starts with one opportunity.
                    </p>
                  </div>
                </div>

              </div>

              {/* FLOATING CARD */}
              <div className="absolute -bottom-7 -left-7 bg-white rounded-2xl shadow-xl border border-slate-100 p-4 hidden md:flex items-center gap-3">
                <div className="w-11 h-11 bg-green-100 rounded-xl flex items-center justify-center text-green-600">
                  <ShieldCheck size={23} />
                </div>

                <div>
                  <p className="text-sm font-bold text-slate-800">
                    Your journey, your choice
                  </p>
                  <p className="text-xs text-slate-500">
                    Apply directly with employers
                  </p>
                </div>
              </div>

            </div>
          </div>
        </div>
      </section>

      {/* FEATURES SECTION */}
      <section className="py-24 px-5 sm:px-8">
        <div className="max-w-7xl mx-auto">

          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-blue-600 font-bold text-sm uppercase tracking-widest">
              Why ApplyUrJoB?
            </span>

            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-slate-900 mt-4">
              Everything You Need to
              <span className="gradient-text"> Move Forward</span>
            </h2>

            <p className="text-slate-500 mt-5 leading-relaxed">
              A simple and convenient platform to discover
              opportunities and manage your job search journey.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-7">

            <div className="bg-white p-8 rounded-3xl border border-slate-200 card-hover">
              <div className="w-14 h-14 rounded-2xl bg-blue-100 text-blue-600 flex items-center justify-center mb-7">
                <Briefcase size={27} />
              </div>

              <h3 className="text-xl font-extrabold text-slate-900">
                Explore Job Listings
              </h3>

              <p className="text-slate-500 mt-4 leading-relaxed">
                Browse available positions across different
                industries, roles and locations.
              </p>

              <Link to="/jobs" className="inline-flex items-center gap-2 mt-6 text-blue-600 font-bold text-sm hover:gap-3 transition-all">
                Explore jobs <ArrowRight size={17} />
              </Link>
            </div>

            <div className="bg-white p-8 rounded-3xl border border-slate-200 card-hover">
              <div className="w-14 h-14 rounded-2xl bg-purple-100 text-purple-600 flex items-center justify-center mb-7">
                <Target size={27} />
              </div>

              <h3 className="text-xl font-extrabold text-slate-900">
                Find Relevant Roles
              </h3>

              <p className="text-slate-500 mt-4 leading-relaxed">
                Use search and available filters to narrow down
                opportunities that match your interests.
              </p>

              <Link to="/jobs" className="inline-flex items-center gap-2 mt-6 text-purple-600 font-bold text-sm hover:gap-3 transition-all">
                Find opportunities <ArrowRight size={17} />
              </Link>
            </div>

            <div className="bg-white p-8 rounded-3xl border border-slate-200 card-hover">
              <div className="w-14 h-14 rounded-2xl bg-green-100 text-green-600 flex items-center justify-center mb-7">
                <TrendingUp size={27} />
              </div>

              <h3 className="text-xl font-extrabold text-slate-900">
                Track Your Progress
              </h3>

              <p className="text-slate-500 mt-4 leading-relaxed">
                Keep track of the opportunities you have applied
                for and update your application status.
              </p>

              <Link to="/my-applications" className="inline-flex items-center gap-2 mt-6 text-green-600 font-bold text-sm hover:gap-3 transition-all">
                My applications <ArrowRight size={17} />
              </Link>
            </div>

          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="bg-white py-24 px-5 sm:px-8">
        <div className="max-w-7xl mx-auto">

          <div className="text-center mb-16">
            <span className="text-blue-600 font-bold text-sm uppercase tracking-widest">
              Simple Process
            </span>

            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-slate-900 mt-4">
              How It Works
            </h2>

            <p className="text-slate-500 mt-4">
              Three simple steps to move closer to your career goals.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-12">

            <div className="text-center">
              <div className="relative w-20 h-20 mx-auto rounded-3xl bg-blue-600 text-white flex items-center justify-center shadow-xl shadow-blue-200">
                <Users size={32} />
                <span className="absolute -top-3 -right-3 w-8 h-8 rounded-full bg-slate-900 text-white text-sm font-bold flex items-center justify-center">
                  01
                </span>
              </div>

              <h3 className="text-xl font-extrabold text-slate-900 mt-7">
                Create Your Account
              </h3>

              <p className="text-slate-500 mt-3 leading-relaxed max-w-xs mx-auto">
                Register and get started with your job discovery journey.
              </p>
            </div>

            <div className="text-center">
              <div className="relative w-20 h-20 mx-auto rounded-3xl bg-indigo-600 text-white flex items-center justify-center shadow-xl shadow-indigo-200">
                <Search size={32} />
                <span className="absolute -top-3 -right-3 w-8 h-8 rounded-full bg-slate-900 text-white text-sm font-bold flex items-center justify-center">
                  02
                </span>
              </div>

              <h3 className="text-xl font-extrabold text-slate-900 mt-7">
                Discover Opportunities
              </h3>

              <p className="text-slate-500 mt-3 leading-relaxed max-w-xs mx-auto">
                Search for positions that match your skills and interests.
              </p>
            </div>

            <div className="text-center">
              <div className="relative w-20 h-20 mx-auto rounded-3xl bg-green-600 text-white flex items-center justify-center shadow-xl shadow-green-200">
                <Zap size={32} />
                <span className="absolute -top-3 -right-3 w-8 h-8 rounded-full bg-slate-900 text-white text-sm font-bold flex items-center justify-center">
                  03
                </span>
              </div>

              <h3 className="text-xl font-extrabold text-slate-900 mt-7">
                Apply and Track
              </h3>

              <p className="text-slate-500 mt-3 leading-relaxed max-w-xs mx-auto">
                Continue to employer websites and track your applications.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="px-5 sm:px-8 py-24">
        <div className="relative overflow-hidden max-w-7xl mx-auto rounded-[2rem] bg-gradient-to-br from-blue-700 via-blue-700 to-indigo-800 px-7 py-16 sm:px-14 sm:py-20 text-center shadow-2xl shadow-blue-200">

          <div className="absolute -top-24 -right-20 w-80 h-80 rounded-full bg-white/10 blur-3xl" />
          <div className="absolute -bottom-24 -left-20 w-80 h-80 rounded-full bg-indigo-300/20 blur-3xl" />

          <div className="relative">
            <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 text-blue-100 px-4 py-2 rounded-full text-sm font-semibold">
              <Sparkles size={16} />
              Your future starts today
            </div>

            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white mt-7 leading-tight">
              Your Next Opportunity
              <span className="block text-blue-200">
                Is Waiting for You.
              </span>
            </h2>

            <p className="mt-6 text-blue-100 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
              Take charge of your career journey. Explore opportunities,
              connect with employers and move closer to your goals.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-10">
              <Link
                to="/jobs"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-white text-blue-700 px-8 py-4 rounded-xl font-bold hover:bg-blue-50 hover:-translate-y-1 transition-all shadow-lg"
              >
                Explore Jobs
                <ArrowRight size={19} />
              </Link>

              <Link
                to="/register"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-blue-500/30 border border-white/30 text-white px-8 py-4 rounded-xl font-bold hover:bg-white/20 transition-all"
              >
                Get Started
                <Sparkles size={18} />
              </Link>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}

export default Home;

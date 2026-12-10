
import { Search, MapPin, Briefcase, ArrowUpDown, RotateCcw } from "lucide-react";

function SearchBar({
  search,
  setSearch,
  locationFilter,
  setLocationFilter,
  employmentTypeFilter,
  setEmploymentTypeFilter,
  sortBy,
  setSortBy,
  locations,
  onClear,
}) {
  return (
    <div className="bg-white shadow rounded-xl p-6 mb-8">

      <div className="grid md:grid-cols-2 gap-4">

        {/* Keyword Search */}
        <div className="relative">
          <Search
            className="absolute left-3 top-3.5 text-gray-400"
            size={19}
          />

          <input
            type="text"
            placeholder="Search job title, company or skills..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full border rounded-lg pl-10 pr-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {/* Location */}
        <div className="relative">
          <MapPin
            className="absolute left-3 top-3.5 text-gray-400"
            size={19}
          />

          <select
            value={locationFilter}
            onChange={(e) => setLocationFilter(e.target.value)}
            className="w-full border rounded-lg pl-10 pr-4 py-3 outline-none focus:ring-2 focus:ring-blue-500 bg-white"
          >
            <option value="">All Locations</option>

            {locations.map((location) => (
              <option key={location} value={location}>
                {location}
              </option>
            ))}
          </select>
        </div>

        {/* Employment Type */}
        <div className="relative">
          <Briefcase
            className="absolute left-3 top-3.5 text-gray-400"
            size={19}
          />

          <select
            value={employmentTypeFilter}
            onChange={(e) => setEmploymentTypeFilter(e.target.value)}
            className="w-full border rounded-lg pl-10 pr-4 py-3 outline-none focus:ring-2 focus:ring-blue-500 bg-white"
          >
            <option value="">All Employment Types</option>
            <option value="Full-time">Full-time</option>
            <option value="Part-time">Part-time</option>
            <option value="Internship">Internship</option>
            <option value="Contract">Contract</option>
          </select>
        </div>

        {/* Sorting */}
        <div className="relative">
          <ArrowUpDown
            className="absolute left-3 top-3.5 text-gray-400"
            size={19}
          />

          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="w-full border rounded-lg pl-10 pr-4 py-3 outline-none focus:ring-2 focus:ring-blue-500 bg-white"
          >
            <option value="latest">Latest First</option>
            <option value="oldest">Oldest First</option>
            <option value="salary-high">Salary: High to Low</option>
            <option value="salary-low">Salary: Low to High</option>
          </select>
        </div>

      </div>

      {/* Clear Filters */}
      <div className="flex justify-end mt-5">
        <button
          type="button"
          onClick={onClear}
          className="flex items-center gap-2 text-blue-600 hover:text-blue-800 font-medium"
        >
          <RotateCcw size={16} />
          Clear Filters
        </button>
      </div>

    </div>
  );
}

export default SearchBar;

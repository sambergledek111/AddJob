import React, { useState, useMemo } from 'react';
import FilterTags from '../components/loker/FilterTags';
import JobCard from '../components/home/JobCard';
import { jobsData, jobCategories } from '../utils/jobsData';
import { Search, SlidersHorizontal, MapPin, TrendingUp } from 'lucide-react';

const Loker = () => {
  const [activeFilter, setActiveFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('recent');

  // Filter jobs based on active filter and search query
  const filteredJobs = useMemo(() => {
    let filtered = jobsData;

    // Apply category filter
    if (activeFilter !== 'all') {
      filtered = filtered.filter(job => {
        switch (activeFilter) {
          case 'full-time':
            return job.type === 'Full-time';
          case 'part-time':
            return job.type === 'Part-time';
          case 'remote':
            return job.remote === true;
          case 'intern':
            return job.type === 'Intern';
          default:
            return true;
        }
      });
    }

    // Apply search filter
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(job =>
        job.title.toLowerCase().includes(query) ||
        job.company.toLowerCase().includes(query) ||
        job.location.toLowerCase().includes(query) ||
        job.description.toLowerCase().includes(query)
      );
    }

    // Apply sorting
    if (sortBy === 'recent') {
      // Already sorted by most recent in dummy data
    } else if (sortBy === 'salary') {
      filtered = [...filtered].sort((a, b) => {
        const salaryA = parseInt(a.salary.match(/\d+/g)?.[0] || 0);
        const salaryB = parseInt(b.salary.match(/\d+/g)?.[0] || 0);
        return salaryB - salaryA;
      });
    }

    return filtered;
  }, [activeFilter, searchQuery, sortBy]);

  const handleJobClick = (job) => {
    console.log('Job clicked:', job);
    // TODO: Navigate to job detail page
  };

  return (
    <div className="py-6 space-y-6">
      {/* Search Bar */}
      <div className="card p-4 animate-fade-in">
        <div className="relative">
          <Search 
            className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" 
            aria-hidden="true"
          />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Cari pekerjaan berdasarkan posisi, perusahaan, atau lokasi..."
            className="w-full pl-12 pr-4 py-3 rounded-xl border border-gray-200 
                     focus:border-primary focus:ring-2 focus:ring-primary/20 
                     outline-none transition-all duration-200"
            aria-label="Cari lowongan kerja"
          />
        </div>
      </div>

      {/* Filter Tags */}
      <div className="animate-slide-down">
        <FilterTags
          filters={jobCategories}
          activeFilter={activeFilter}
          onFilterChange={setActiveFilter}
        />
      </div>

      {/* Results Header */}
      <div className="flex items-center justify-between animate-slide-up">
        <div className="flex items-center gap-2">
          <TrendingUp className="w-5 h-5 text-primary" />
          <h2 className="text-lg font-bold text-secondary">
            Hasil Pencarian
            <span className="ml-2 text-primary">
              ({filteredJobs.length})
            </span>
          </h2>
        </div>

        {/* Sort Dropdown */}
        <div className="flex items-center gap-2">
          <SlidersHorizontal className="w-4 h-4 text-gray-400" />
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="px-3 py-2 rounded-lg border border-gray-200 
                     text-sm font-medium text-gray-700
                     focus:border-primary focus:ring-2 focus:ring-primary/20 
                     outline-none transition-all duration-200 cursor-pointer
                     bg-white hover:bg-gray-50"
            aria-label="Urutkan berdasarkan"
          >
            <option value="recent">Terbaru</option>
            <option value="salary">Gaji Tertinggi</option>
          </select>
        </div>
      </div>

      {/* Popular Locations */}
      <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide animate-slide-up"
           style={{ animationDelay: '0.1s' }}>
        {['Jakarta', 'Bandung', 'Surabaya', 'Yogyakarta', 'Bali'].map((city, index) => (
          <button
            key={city}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg 
                     bg-white border border-gray-200 text-gray-700 text-sm
                     hover:border-primary hover:bg-primary/5 hover:text-primary
                     transition-all duration-200 whitespace-nowrap"
          >
            <MapPin className="w-3.5 h-3.5" />
            {city}
          </button>
        ))}
      </div>

      {/* Job Results Grid */}
      {filteredJobs.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 animate-fade-in">
          {filteredJobs.map((job, index) => (
            <div
              key={job.id}
              className="animate-scale-in"
              style={{ animationDelay: `${index * 0.03}s` }}
            >
              <JobCard job={job} onClick={handleJobClick} />
            </div>
          ))}
        </div>
      ) : (
        // Empty State
        <div className="card p-12 text-center animate-fade-in">
          <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-gray-100 
                        flex items-center justify-center">
            <Search className="w-10 h-10 text-gray-400" />
          </div>
          <h3 className="text-xl font-bold text-secondary mb-2">
            Tidak ada hasil ditemukan
          </h3>
          <p className="text-gray-600 mb-6 max-w-md mx-auto">
            Coba ubah kata kunci pencarian atau filter yang kamu gunakan
          </p>
          <button
            onClick={() => {
              setSearchQuery('');
              setActiveFilter('all');
            }}
            className="btn-primary px-6 py-2"
          >
            Reset Pencarian
          </button>
        </div>
      )}

      {/* Load More Button (if many results) */}
      {filteredJobs.length > 9 && (
        <div className="text-center pt-4 animate-slide-up">
          <button className="btn-outline px-8 py-3">
            Muat Lebih Banyak
          </button>
        </div>
      )}

      {/* Pro Tip */}
      <div className="card p-5 bg-gradient-to-r from-blue-50 to-primary/5 
                    border border-primary/20 animate-slide-up"
           style={{ animationDelay: '0.2s' }}>
        <div className="flex items-start gap-3">
          <div className="p-2 bg-primary/10 rounded-lg flex-shrink-0">
            <span className="text-xl">💡</span>
          </div>
          <div>
            <h4 className="font-semibold text-secondary mb-1">
              Tips Pencarian
            </h4>
            <p className="text-sm text-gray-600">
              Gunakan kata kunci spesifik seperti "React Developer" atau "Marketing Manager" 
              untuk hasil yang lebih akurat. Kamu juga bisa mencari berdasarkan nama perusahaan!
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Loker;
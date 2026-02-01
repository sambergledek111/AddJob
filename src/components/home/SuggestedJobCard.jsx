import React, { useState } from 'react';
import { MapPin, Bookmark, Clock, Briefcase } from 'lucide-react';

const JobCard = ({ job, onClick }) => {
  const [isBookmarked, setIsBookmarked] = useState(job.bookmarked || false);

  const handleBookmark = (e) => {
    e.stopPropagation();
    setIsBookmarked(!isBookmarked);
    // TODO: Add API call to save bookmark in Phase 8
  };

  return (
    <div
      onClick={() => onClick && onClick(job)}
      className="card-hover cursor-pointer group relative overflow-hidden"
    >
      {/* Job Type Badge */}
      <div className="absolute top-4 left-4 z-10">
        <span className={`badge text-xs font-semibold ${
          job.type === 'Full-time' 
            ? 'bg-primary/10 text-primary-700'
            : job.type === 'Part-time'
            ? 'bg-purple-100 text-purple-700'
            : 'bg-green-100 text-green-700'
        }`}>
          {job.type}
        </span>
      </div>

      {/* Bookmark Button */}
      <button
        onClick={handleBookmark}
        className="absolute top-4 right-4 z-10 p-2 rounded-full 
                   bg-white/90 backdrop-blur-sm shadow-soft
                   hover:bg-white hover:scale-110 transition-all duration-200
                   group-hover:shadow-medium"
        aria-label={isBookmarked ? 'Hapus bookmark' : 'Simpan pekerjaan'}
      >
        <Bookmark
          className={`w-5 h-5 transition-colors duration-200 ${
            isBookmarked 
              ? 'fill-primary text-primary' 
              : 'text-gray-400 hover:text-primary'
          }`}
        />
      </button>

      {/* Remote Badge (if applicable) */}
      {job.remote && (
        <div className="absolute top-14 left-4 z-10">
          <span className="badge bg-blue-100 text-blue-700 text-xs font-medium">
            🌍 Remote
          </span>
        </div>
      )}

      <div className="p-5">
        {/* Company Logo and Info */}
        <div className="flex items-start gap-4 mb-4">
          <div className="flex-shrink-0">
            <div className="w-14 h-14 rounded-xl overflow-hidden bg-gray-100 
                          shadow-soft group-hover:shadow-medium transition-shadow duration-200">
              <img
                src={job.logo}
                alt={`${job.company} logo`}
                className="w-full h-full object-cover"
                onError={(e) => {
                  e.target.src = 'https://via.placeholder.com/100x100?text=' + job.company.charAt(0);
                }}
              />
            </div>
          </div>

          <div className="flex-1 min-w-0">
            <h3 className="font-semibold text-lg text-secondary mb-1 
                         group-hover:text-primary transition-colors duration-200 
                         line-clamp-1">
              {job.title}
            </h3>
            <p className="text-gray-600 font-medium text-sm mb-2">
              {job.company}
            </p>
          </div>
        </div>

        {/* Job Details */}
        <div className="space-y-2 mb-4">
          {/* Location */}
          <div className="flex items-center gap-2 text-gray-600">
            <MapPin className="w-4 h-4 text-gray-400 flex-shrink-0" />
            <span className="text-sm line-clamp-1">{job.location}</span>
          </div>

          {/* Salary */}
          <div className="flex items-center gap-2">
            <Briefcase className="w-4 h-4 text-gray-400 flex-shrink-0" />
            <span className="text-sm font-semibold text-primary">
              {job.salary}
            </span>
          </div>

          {/* Posted Time */}
          <div className="flex items-center gap-2 text-gray-500">
            <Clock className="w-4 h-4 flex-shrink-0" />
            <span className="text-xs">{job.posted}</span>
          </div>
        </div>

        {/* Requirements Tags */}
        {job.requirements && job.requirements.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-4">
            {job.requirements.slice(0, 3).map((req, index) => (
              <span
                key={index}
                className="px-2.5 py-1 bg-gray-100 text-gray-700 rounded-lg 
                         text-xs font-medium hover:bg-gray-200 transition-colors duration-200"
              >
                {req}
              </span>
            ))}
            {job.requirements.length > 3 && (
              <span className="px-2.5 py-1 text-gray-500 text-xs font-medium">
                +{job.requirements.length - 3} lainnya
              </span>
            )}
          </div>
        )}

        {/* Description Preview */}
        <p className="text-sm text-gray-600 line-clamp-2 mb-4">
          {job.description}
        </p>

        {/* Action Button */}
        <button className="w-full btn-primary py-2.5 text-sm font-semibold
                         opacity-0 group-hover:opacity-100 transition-opacity duration-200">
          Lihat Detail
        </button>
      </div>

      {/* Hover Border Effect */}
      <div className="absolute inset-0 border-2 border-primary rounded-2xl 
                    opacity-0 group-hover:opacity-100 transition-opacity duration-200 
                    pointer-events-none" />
    </div>
  );
};

export default JobCard;
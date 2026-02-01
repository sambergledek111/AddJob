import React from 'react';

const TersimpanTab = () => {
  // Mock data for saved jobs
  const savedJobs = [
    {
      id: 1,
      title: 'React Developer',
      company: 'Digital Agency',
      location: 'Jakarta',
      type: 'Full-time',
      salary: 'Rp 10.000.000 - Rp 15.000.000',
      savedDate: '1 hari yang lalu',
      isRemote: false
    },
    {
      id: 2,
      title: 'Fullstack Developer',
      company: 'Tech Solutions',
      location: 'Remote',
      type: 'Remote',
      salary: 'Rp 12.000.000 - Rp 18.000.000',
      savedDate: '3 hari yang lalu',
      isRemote: true
    },
    {
      id: 3,
      title: 'Mobile Developer',
      company: 'App Studio',
      location: 'Bandung',
      type: 'Full-time',
      salary: 'Rp 9.000.000 - Rp 14.000.000',
      savedDate: '5 hari yang lalu',
      isRemote: false
    }
  ];

  const handleRemoveBookmark = (jobId) => {
    // TODO: Implement remove bookmark functionality
    console.log('Remove bookmark for job:', jobId);
  };

  if (savedJobs.length === 0) {
    return (
      <div className="text-center py-16">
        <div className="w-20 h-20 bg-gray-200 rounded-full mx-auto mb-4 flex items-center justify-center">
          <svg className="w-10 h-10 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
          </svg>
        </div>
        <p className="text-gray-500 text-sm">Belum ada pekerjaan tersimpan</p>
        <p className="text-gray-400 text-xs mt-1">Simpan pekerjaan yang menarik untuk kamu lamar nanti</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {savedJobs.map((job) => (
        <div
          key={job.id}
          className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 hover:shadow-md transition-shadow"
        >
          {/* Job Header */}
          <div className="flex items-start justify-between mb-3">
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-1">
                <h3 className="text-base font-semibold text-gray-800">
                  {job.title}
                </h3>
                {job.isRemote && (
                  <span className="px-2 py-0.5 bg-purple-100 text-purple-700 text-xs font-medium rounded">
                    Remote
                  </span>
                )}
              </div>
              <p className="text-sm text-gray-600">{job.company}</p>
            </div>
            <button
              onClick={() => handleRemoveBookmark(job.id)}
              className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
              aria-label="Remove bookmark"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
              </svg>
            </button>
          </div>

          {/* Job Details */}
          <div className="space-y-2 mb-3">
            <div className="flex items-center text-sm text-gray-600">
              <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              {job.location}
            </div>
            <div className="flex items-center text-sm text-gray-600">
              <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
              {job.type}
            </div>
            <div className="flex items-center text-sm font-medium text-blue-600">
              <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              {job.salary}
            </div>
          </div>

          {/* Footer */}
          <div className="flex items-center justify-between pt-3 border-t border-gray-100">
            <span className="text-xs text-gray-500">
              Disimpan {job.savedDate}
            </span>
            <button className="px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700 transition-colors">
              Lamar Sekarang
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default TersimpanTab;
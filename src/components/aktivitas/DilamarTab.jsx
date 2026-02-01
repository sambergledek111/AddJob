import React from 'react';

const DilamarTab = () => {
  // Mock data for applied jobs
  const appliedJobs = [
    {
      id: 1,
      title: 'Frontend Developer',
      company: 'Tech Corp',
      location: 'Jakarta',
      type: 'Full-time',
      salary: 'Rp 8.000.000 - Rp 12.000.000',
      appliedDate: '2 hari yang lalu',
      status: 'Diproses',
      statusColor: 'yellow'
    },
    {
      id: 2,
      title: 'UI/UX Designer',
      company: 'Creative Studio',
      location: 'Bandung',
      type: 'Remote',
      salary: 'Rp 7.000.000 - Rp 10.000.000',
      appliedDate: '5 hari yang lalu',
      status: 'Diterima',
      statusColor: 'green'
    },
    {
      id: 3,
      title: 'Backend Developer',
      company: 'Startup Inc',
      location: 'Surabaya',
      type: 'Full-time',
      salary: 'Rp 9.000.000 - Rp 15.000.000',
      appliedDate: '1 minggu yang lalu',
      status: 'Ditolak',
      statusColor: 'red'
    },
    {
      id: 4,
      title: 'Product Manager',
      company: 'Business Solutions',
      location: 'Jakarta',
      type: 'Full-time',
      salary: 'Rp 12.000.000 - Rp 18.000.000',
      appliedDate: '3 hari yang lalu',
      status: 'Diproses',
      statusColor: 'yellow'
    }
  ];

  const getStatusBadgeClasses = (color) => {
    const baseClasses = 'px-3 py-1 rounded-full text-xs font-medium';
    switch (color) {
      case 'yellow':
        return `${baseClasses} bg-yellow-100 text-yellow-700`;
      case 'green':
        return `${baseClasses} bg-green-100 text-green-700`;
      case 'red':
        return `${baseClasses} bg-red-100 text-red-700`;
      default:
        return `${baseClasses} bg-gray-100 text-gray-700`;
    }
  };

  if (appliedJobs.length === 0) {
    return (
      <div className="text-center py-16">
        <div className="w-20 h-20 bg-gray-200 rounded-full mx-auto mb-4 flex items-center justify-center">
          <svg className="w-10 h-10 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
          </svg>
        </div>
        <p className="text-gray-500 text-sm">Belum ada lamaran</p>
        <p className="text-gray-400 text-xs mt-1">Mulai melamar pekerjaan yang kamu minati</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {appliedJobs.map((job) => (
        <div
          key={job.id}
          className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 hover:shadow-md transition-shadow"
        >
          {/* Job Header */}
          <div className="flex items-start justify-between mb-3">
            <div className="flex-1">
              <h3 className="text-base font-semibold text-gray-800 mb-1">
                {job.title}
              </h3>
              <p className="text-sm text-gray-600">{job.company}</p>
            </div>
            <span className={getStatusBadgeClasses(job.statusColor)}>
              {job.status}
            </span>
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
              Dilamar {job.appliedDate}
            </span>
            <button className="text-sm text-blue-600 font-medium hover:text-blue-700">
              Lihat Detail
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default DilamarTab;
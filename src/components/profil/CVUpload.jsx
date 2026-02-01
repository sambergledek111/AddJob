import React, { useState } from 'react';

const CVUpload = () => {
  const [cvFile, setCvFile] = useState({
    name: 'CV_JohnDoe_2024.pdf',
    size: '2.4 MB',
    uploadDate: '15 Jan 2024'
  });

  const handleUploadNew = () => {
    // TODO: Implement file upload functionality
    console.log('Upload new CV');
  };

  const handleViewCV = () => {
    // TODO: Implement view CV functionality
    console.log('View CV');
  };

  const handleDeleteCV = () => {
    // TODO: Implement delete CV functionality
    if (window.confirm('Apakah Anda yakin ingin menghapus CV ini?')) {
      setCvFile(null);
    }
  };

  return (
    <div className="space-y-4">
      {/* Section Header */}
      <div className="flex items-center justify-between">
        <h3 className="text-base font-semibold text-gray-800">Curriculum Vitae</h3>
      </div>

      {cvFile ? (
        /* CV Card - When CV exists */
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
          <div className="flex items-start space-x-4">
            {/* PDF Icon */}
            <div className="flex-shrink-0">
              <div className="w-12 h-12 bg-red-50 rounded-lg flex items-center justify-center">
                <svg className="w-6 h-6 text-red-600" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8l-6-6z" />
                  <path d="M14 2v6h6" fill="white" />
                  <text x="8" y="17" fontSize="6" fill="white" fontWeight="bold">PDF</text>
                </svg>
              </div>
            </div>

            {/* File Info */}
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-gray-800 truncate">
                {cvFile.name}
              </p>
              <div className="flex items-center space-x-2 mt-1">
                <span className="text-xs text-gray-500">{cvFile.size}</span>
                <span className="text-xs text-gray-400">•</span>
                <span className="text-xs text-gray-500">Diunggah {cvFile.uploadDate}</span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex items-center space-x-1">
              <button
                onClick={handleViewCV}
                className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                title="Lihat CV"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                </svg>
              </button>
              <button
                onClick={handleDeleteCV}
                className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                title="Hapus CV"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                </svg>
              </button>
            </div>
          </div>

          {/* Upload New Button */}
          <button
            onClick={handleUploadNew}
            className="w-full mt-4 py-2.5 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors"
          >
            Unggah Baru
          </button>
        </div>
      ) : (
        /* Empty State - When no CV */
        <div className="bg-white rounded-lg shadow-sm border-2 border-dashed border-gray-300 p-8">
          <div className="text-center">
            <div className="w-16 h-16 bg-gray-100 rounded-full mx-auto mb-4 flex items-center justify-center">
              <svg className="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
              </svg>
            </div>
            <h4 className="text-sm font-medium text-gray-800 mb-1">
              Belum ada CV yang diunggah
            </h4>
            <p className="text-xs text-gray-500 mb-4">
              Unggah CV Anda untuk mempermudah proses lamaran
            </p>
            <button
              onClick={handleUploadNew}
              className="px-6 py-2.5 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors"
            >
              Unggah CV
            </button>
            <p className="text-xs text-gray-400 mt-3">
              Format: PDF, maksimal 5 MB
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

export default CVUpload;
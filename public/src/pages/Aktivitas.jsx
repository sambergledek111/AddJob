import React, { useState } from 'react';
import DilamarTab from '../components/aktivitas/DilamarTab';
import TersimpanTab from '../components/aktivitas/TersimpanTab';

const Aktivitas = () => {
  const [activeTab, setActiveTab] = useState('dilamar');

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      {/* Page Header */}
      <div className="bg-white border-b border-gray-200 sticky top-16 z-10">
        <h1 className="text-xl font-semibold text-gray-800 px-6 py-4">
          Aktivitas
        </h1>

        {/* Tab Navigation */}
        <div className="flex border-b border-gray-200">
          <button
            onClick={() => setActiveTab('dilamar')}
            className={`flex-1 py-3 text-sm font-medium transition-colors relative ${
              activeTab === 'dilamar'
                ? 'text-blue-600'
                : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            Dilamar
            {activeTab === 'dilamar' && (
              <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-blue-600" />
            )}
          </button>
          <button
            onClick={() => setActiveTab('tersimpan')}
            className={`flex-1 py-3 text-sm font-medium transition-colors relative ${
              activeTab === 'tersimpan'
                ? 'text-blue-600'
                : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            Tersimpan
            {activeTab === 'tersimpan' && (
              <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-blue-600" />
            )}
          </button>
        </div>
      </div>

      {/* Tab Content */}
      <div className="px-6 py-4">
        {activeTab === 'dilamar' ? <DilamarTab /> : <TersimpanTab />}
      </div>
    </div>
  );
};

export default Aktivitas;
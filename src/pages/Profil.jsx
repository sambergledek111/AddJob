import React from 'react';
import UserInfoCard from '../components/profil/UserInfoCard';
import ContactDetails from '../components/profil/ContactDetails';
import CVUpload from '../components/profil/CVUpload';

const Profil = () => {
  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      {/* Page Header */}
      <div className="bg-white border-b border-gray-200">
        <h1 className="text-xl font-semibold text-gray-800 px-6 py-4">
          Profil
        </h1>
      </div>

      {/* Content */}
      <div className="px-6 py-6 space-y-6">
        {/* User Info Section */}
        <UserInfoCard />

        {/* Contact Details Section */}
        <ContactDetails />

        {/* CV Upload Section */}
        <CVUpload />

        {/* Logout Button */}
        <button className="w-full py-3 bg-red-50 text-red-600 font-medium rounded-lg hover:bg-red-100 transition-colors border border-red-200">
          Keluar
        </button>
      </div>
    </div>
  );
};

export default Profil;
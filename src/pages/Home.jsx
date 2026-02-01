import React, { useState } from 'react';
import ForYouCarousel from '../components/home/ForYouCarousel';
import JobCard from '../components/home/JobCard';
import { jobsData, featuredJobs } from '../utils/jobsData';
import { TrendingUp, Sparkles } from 'lucide-react';

const Home = () => {
  // Get first 6 jobs for suggested section
  const suggestedJobs = jobsData.slice(0, 6);

  const handleJobClick = (job) => {
    // TODO: Navigate to job detail page in future phase
    console.log('Job clicked:', job);
  };

  return (
    <div className="py-6 space-y-8">
      {/* Welcome Banner */}
      <div className="card p-6 bg-gradient-to-r from-primary/10 via-primary/5 to-transparent 
                    border border-primary/20">
        <div className="flex items-start gap-4">
          <div className="p-3 bg-primary/10 rounded-xl">
            <Sparkles className="w-6 h-6 text-primary" />
          </div>
          <div className="flex-1">
            <h2 className="text-xl font-bold text-secondary mb-1">
              Selamat Datang di AddJob! 👋
            </h2>
            <p className="text-gray-600 text-sm">
              Temukan pekerjaan impianmu dari 156+ lowongan terbaru
            </p>
          </div>
        </div>
      </div>

      {/* For You Carousel */}
      <section className="animate-fade-in">
        <ForYouCarousel items={featuredJobs} />
      </section>

      {/* Quick Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 animate-slide-up">
        {[
          { label: 'Total Lowongan', value: '156+', icon: '💼' },
          { label: 'Perusahaan', value: '50+', icon: '🏢' },
          { label: 'Remote Jobs', value: '67', icon: '🌍' },
          { label: 'Fresh Grads', value: '23', icon: '🎓' }
        ].map((stat, index) => (
          <div 
            key={index} 
            className="card p-4 text-center hover:shadow-medium transition-shadow duration-200"
            style={{ animationDelay: `${index * 0.1}s` }}
          >
            <div className="text-2xl mb-2">{stat.icon}</div>
            <div className="text-2xl font-bold text-primary mb-1">{stat.value}</div>
            <div className="text-xs text-gray-600">{stat.label}</div>
          </div>
        ))}
      </div>

      {/* Suggested Jobs Section */}
      <section className="animate-slide-up" style={{ animationDelay: '0.2s' }}>
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-primary" />
            <h2 className="text-xl font-bold text-secondary">
              Pekerjaan yang Disarankan
            </h2>
          </div>
          <button className="text-primary hover:text-primary-600 font-medium text-sm 
                           transition-colors duration-200">
            Lihat Semua →
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {suggestedJobs.map((job, index) => (
            <div
              key={job.id}
              className="animate-scale-in"
              style={{ animationDelay: `${index * 0.05}s` }}
            >
              <JobCard job={job} onClick={handleJobClick} />
            </div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <div className="card p-8 text-center bg-gradient-to-br from-primary/5 to-primary/10 
                    border border-primary/20 animate-slide-up"
           style={{ animationDelay: '0.3s' }}>
        <h3 className="text-2xl font-bold text-secondary mb-2">
          Siap Memulai Karir Baru?
        </h3>
        <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
          Jelajahi ribuan lowongan kerja dari perusahaan terbaik dan temukan 
          pekerjaan yang sesuai dengan skill dan passion kamu
        </p>
        <button className="btn-primary px-8 py-3 shadow-primary">
          Jelajahi Semua Lowongan
        </button>
      </div>
    </div>
  );
};

export default Home;
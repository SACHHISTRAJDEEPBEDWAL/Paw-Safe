import { useState } from 'react';
import { MapPin, Navigation } from 'lucide-react';

const VolunteerMap = () => {
  return (
    <div className="min-h-screen bg-[var(--bg)] pt-24 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex flex-col">
        <div className="flex items-center gap-4 mb-8">
          <div className="w-12 h-12 rounded-xl bg-[var(--primary-50)] flex items-center justify-center text-[var(--primary)]">
            <MapPin className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-3xl font-bold font-['Playfair_Display']">Rescue Map</h1>
            <p className="text-[var(--text-light)]">Live view of rescue requests in your area</p>
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-sm border border-[var(--border-light)] p-8 text-center flex-1 min-h-[500px] flex flex-col items-center justify-center">
          <MapPin className="w-16 h-16 text-gray-300 mx-auto mb-4" />
          <h2 className="text-2xl font-bold font-['Playfair_Display'] mb-2">Map Integration Coming Soon</h2>
          <p className="text-[var(--text-light)] max-w-md mx-auto mb-6">
            We are integrating with Google Maps API to provide you with real-time routing to emergency rescues.
          </p>
          <a href="/volunteer-dash" className="btn-primary inline-flex items-center gap-2">
            <Navigation className="w-4 h-4" /> Back to Dashboard
          </a>
        </div>
      </div>
    </div>
  );
};

export default VolunteerMap;

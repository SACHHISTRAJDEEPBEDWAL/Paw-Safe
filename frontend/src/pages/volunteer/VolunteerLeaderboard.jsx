import { useState, useEffect } from 'react';
import { Star, Trophy, Medal, Award } from 'lucide-react';

const VolunteerLeaderboard = () => {
  const [leaders, setLeaders] = useState([
    { id: 1, name: 'Ananya Desai', rescues: 45, rating: 4.9, badge: 'gold' },
    { id: 2, name: 'Rahul Sharma', rescues: 38, rating: 4.8, badge: 'silver' },
    { id: 3, name: 'Priya Patel', rescues: 32, rating: 4.7, badge: 'bronze' },
    { id: 4, name: 'Vikram Singh', rescues: 25, rating: 4.6, badge: 'none' },
    { id: 5, name: 'Neha Gupta', rescues: 20, rating: 4.5, badge: 'none' },
  ]);

  const getBadgeIcon = (badge, index) => {
    if (index === 0) return <Trophy className="w-6 h-6 text-yellow-500" />;
    if (index === 1) return <Medal className="w-6 h-6 text-gray-400" />;
    if (index === 2) return <Medal className="w-6 h-6 text-amber-600" />;
    return <span className="w-6 font-bold text-gray-400 text-center">#{index + 1}</span>;
  };

  return (
    <div className="min-h-screen bg-[var(--bg)] pt-24 pb-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-4 mb-8">
          <div className="w-12 h-12 rounded-xl bg-yellow-100 flex items-center justify-center text-yellow-600">
            <Star className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-3xl font-bold font-['Playfair_Display']">Leaderboard</h1>
            <p className="text-[var(--text-light)]">Top performing volunteers this month</p>
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-[var(--border-light)] shadow-sm overflow-hidden">
          <div className="p-6 bg-gradient-to-r from-[var(--primary)] to-[var(--primary-dark)] text-white flex flex-col sm:flex-row items-center justify-between gap-4">
            <div>
              <h2 className="text-xl font-bold font-['Playfair_Display']">Your Rank: #12</h2>
              <p className="opacity-80 text-sm">You need 5 more rescues to reach the top 10!</p>
            </div>
            <div className="flex items-center gap-2 bg-white/20 px-4 py-2 rounded-xl backdrop-blur-sm">
              <Award className="w-5 h-5 text-yellow-300" />
              <span className="font-bold">12 Rescues</span>
            </div>
          </div>
          
          <div className="divide-y divide-gray-100">
            {leaders.map((leader, index) => (
              <div key={leader.id} className="p-4 sm:p-6 flex items-center justify-between hover:bg-gray-50 transition">
                <div className="flex items-center gap-4">
                  <div className="flex items-center justify-center w-8">
                    {getBadgeIcon(leader.badge, index)}
                  </div>
                  <div className="w-10 h-10 rounded-full bg-gray-200 flex items-center justify-center font-bold text-gray-600">
                    {leader.name.charAt(0)}
                  </div>
                  <div>
                    <h3 className="font-bold text-[var(--text)]">{leader.name}</h3>
                    <div className="flex items-center gap-1 text-xs text-gray-500">
                      <Star className="w-3 h-3 text-yellow-400 fill-yellow-400" /> {leader.rating} Rating
                    </div>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-bold text-lg text-[var(--primary)]">{leader.rescues}</p>
                  <p className="text-xs text-gray-500">Rescues</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default VolunteerLeaderboard;

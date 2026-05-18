// ========================================
// HOMEPAGE - Hero, Stats, Features, CTA
// ========================================
import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Heart, Shield, MapPin, Search, ArrowRight, PawPrint, Users, Siren, HandHeart, Star, ChevronRight } from 'lucide-react';
import { petsAPI } from '../../services/api';

import { analyticsAPI } from '../../services/api';

const defaultStats = [
  { label: 'Animals Rescued', value: '0', key: 'rescued', icon: Shield },
  { label: 'Adoptions Completed', value: '0', key: 'adoptions', icon: Heart },
  { label: 'Active Volunteers', value: '0', key: 'volunteers', icon: Users },
  { label: 'Cities Covered', value: '0', key: 'cities', icon: MapPin },
];

const features = [
  { icon: Search, title: 'Find Your Companion', desc: 'Browse through our database of rescued animals looking for loving homes. Filter by species, breed, age, and more.', color: 'var(--primary)' },
  { icon: Siren, title: 'Emergency Rescue', desc: 'Report animals in distress with real-time GPS tracking. Our volunteer network responds within minutes.', color: 'var(--secondary)' },
  { icon: HandHeart, title: 'Volunteer & Donate', desc: 'Join our rescue missions or contribute to medical care, food, and shelter for rescued animals.', color: 'var(--accent-dark)' },
  { icon: MapPin, title: 'Lost & Found', desc: 'Lost your pet? Found a stray? Our matching system helps reunite pets with their families.', color: '#0EA5E9' },
];

const successStories = [
  { name: 'Buddy', species: 'Golden Retriever', story: 'Rescued from a construction site with an injured leg. After 3 months of care, Buddy found his forever home with the Sharma family.', image: 'https://images.unsplash.com/photo-1552053831-71594a27632d?auto=format&fit=crop&q=80&w=800' },
  { name: 'Luna', species: 'Persian Cat', story: 'Abandoned in a cardboard box during monsoon season. Luna was nursed back to health and now lives happily in her new home.', image: 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&q=80&w=800' },
  { name: 'Rocky', species: 'German Shepherd', story: 'A former street dog who was trained and rehabilitated. Rocky now works as a therapy dog visiting hospitals.', image: 'https://images.pexels.com/photos/333083/pexels-photo-333083.jpeg?auto=compress&cs=tinysrgb&w=800' },
];

const FeaturedPetCard = ({ pet }) => (
  <div className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1 border border-[var(--border-light)] text-left">
    <div className="relative h-56 bg-[var(--primary-50)] overflow-hidden">
      {pet.primary_image ? (
        <img src={pet.primary_image} alt={pet.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
      ) : (
        <div className="w-full h-full flex items-center justify-center text-4xl">🐾</div>
      )}
      <div className="absolute top-3 left-3 px-3 py-1 bg-[var(--primary)] text-white text-xs font-semibold rounded-full capitalize">{pet.species}</div>
    </div>
    <div className="p-5">
      <div className="flex items-start justify-between mb-1">
        <h3 className="text-lg font-bold font-['Playfair_Display'] text-[var(--text)]">{pet.name}</h3>
        <span className="text-[var(--primary)] font-bold text-sm">₹{pet.adoption_fee}</span>
      </div>
      <p className="text-sm text-[var(--text-light)] mb-3">{pet.breed || 'Mixed Breed'}</p>
      <Link to={`/pets/${pet.id}`} className="block w-full py-2 text-center bg-[var(--primary-50)] text-[var(--primary)] rounded-xl font-medium text-sm hover:bg-[var(--primary)] hover:text-white transition">
        Meet {pet.name}
      </Link>
    </div>
  </div>
);

const HomePage = () => {
  const [currentStory, setCurrentStory] = useState(0);
  const [featuredPets, setFeaturedPets] = useState([]);
  const [liveStats, setLiveStats] = useState({ rescued: 0, adoptions: 0, volunteers: 0, cities: 0 });

  useEffect(() => {
    const timer = setInterval(() => setCurrentStory(prev => (prev + 1) % successStories.length), 5000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const fetchPets = async () => {
      try {
        const res = await petsAPI.getAll({ limit: 4 });
        if (res.data?.data?.pets) {
          setFeaturedPets(res.data.data.pets.slice(0, 4));
        }
      } catch (err) {
        console.error('Failed to fetch featured pets:', err);
      }
    };
    fetchPets();
  }, []);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const res = await analyticsAPI.getPublicStats();
        if (res.data?.success) {
          setLiveStats(res.data.data);
        }
      } catch (err) {
        console.error('Failed to fetch stats:', err);
      }
    };
    fetchStats();
  }, []);

  return (
    <div className="min-h-screen">
      {/* ========== HERO SECTION ========== */}
      <section className="relative min-h-screen flex items-center overflow-hidden gradient-hero">
        {/* Decorative elements */}
        <div className="absolute inset-0">
          <div className="absolute top-20 left-10 w-72 h-72 bg-[var(--accent)]/10 rounded-full blur-3xl animate-float"></div>
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-[var(--primary-light)]/10 rounded-full blur-3xl" style={{animation: 'float 4s ease-in-out infinite 1s'}}></div>
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[var(--secondary)]/5 rounded-full blur-3xl"></div>
          {/* Paw prints pattern */}
          <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='60' height='60' viewBox='0 0 24 24' fill='white'%3E%3Cpath d='M12 10c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm-3.5-2c-.83 0-1.5-.67-1.5-1.5S7.67 5 8.5 5s1.5.67 1.5 1.5S9.33 8 8.5 8zm7 0c-.83 0-1.5-.67-1.5-1.5S14.67 5 15.5 5s1.5.67 1.5 1.5S16.33 8 15.5 8zm-9 4c-.83 0-1.5-.67-1.5-1.5S5.67 9 6.5 9 8 9.67 8 10.5 7.33 12 6.5 12zm11 0c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5z'/%3E%3C/svg%3E")`, backgroundSize: '60px 60px' }}></div>
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32 lg:py-40">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full text-white/80 text-sm mb-8 animate-fadeInUp">
              <PawPrint className="w-4 h-4 text-[var(--accent)]" />
              <span>Lavasa&apos;s Leading Animal Rescue Platform</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-7xl font-extrabold text-white leading-tight mb-6 animate-fadeInUp stagger-1 font-['Playfair_Display']">
              Every Paw Deserves a{' '}
              <span className="relative inline-block">
                <span className="text-[var(--accent)]">Safe Haven</span>
                <svg className="absolute -bottom-2 left-0 w-full" viewBox="0 0 200 12" fill="none"><path d="M2 8c40-6 80-6 120-2s56 4 76 0" stroke="#F4A261" strokeWidth="3" strokeLinecap="round"/></svg>
              </span>
            </h1>

            <p className="text-lg lg:text-xl text-white/70 mb-10 max-w-xl animate-fadeInUp stagger-2 leading-relaxed">
              Report rescues, adopt companions, volunteer for missions, and donate to support animal welfare across Lavasa and surrounding areas.
            </p>

            <div className="flex flex-wrap gap-4 animate-fadeInUp stagger-3">
              <Link to="/pets" className="group inline-flex items-center gap-2 px-8 py-4 bg-[var(--accent)] text-[var(--bg-dark)] font-semibold rounded-xl hover:bg-[var(--accent-light)] transition-all duration-300 hover:shadow-lg hover:shadow-[var(--accent)]/25 hover:-translate-y-0.5">
                Adopt a Pet
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link to="/rescue" className="group inline-flex items-center gap-2 px-8 py-4 bg-white/10 backdrop-blur-sm text-white font-semibold rounded-xl border border-white/20 hover:bg-white/20 transition-all duration-300 hover:-translate-y-0.5">
                <Siren className="w-5 h-5" />
                Report Rescue
              </Link>
            </div>
          </div>
        </div>

        {/* Wave divider */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 100" fill="none" className="w-full"><path d="M0 40L48 45C96 50 192 60 288 62C384 64 480 58 576 50C672 42 768 32 864 35C960 38 1056 54 1152 58C1248 62 1344 54 1392 50L1440 46V100H0V40Z" fill="var(--bg)"/></svg>
        </div>
      </section>

      {/* ========== STATS BAR ========== */}
      <section className="relative -mt-1 bg-[var(--bg)]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6 -mt-12">
            {defaultStats.map((stat, i) => (
              <div key={i} className={`bg-white rounded-2xl p-6 shadow-md hover:shadow-lg transition-all duration-300 hover:-translate-y-1 text-center animate-fadeInUp stagger-${i+1}`}>
                <stat.icon className="w-8 h-8 mx-auto mb-3 text-[var(--primary)]" />
                <p className="text-2xl lg:text-3xl font-bold text-[var(--text)] font-['Playfair_Display']">
                  {liveStats[stat.key] !== undefined ? liveStats[stat.key].toLocaleString() + (liveStats[stat.key] > 0 && stat.key !== 'cities' ? '+' : '') : 'Loading...'}
                </p>
                <p className="text-sm text-[var(--text-light)] mt-1">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ========== FEATURES ========== */}
      <section className="py-24 bg-[var(--bg)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="inline-block px-4 py-1.5 bg-[var(--primary-50)] text-[var(--primary)] rounded-full text-sm font-medium mb-4">What We Do</span>
            <h2 className="text-3xl lg:text-5xl font-bold text-[var(--text)] font-['Playfair_Display']">How PawSafe Works</h2>
            <p className="text-[var(--text-light)] mt-4 max-w-2xl mx-auto text-lg">A complete platform connecting rescuers, volunteers, adopters, and donors.</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, i) => (
              <div key={i} className="group bg-white rounded-2xl p-7 shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-2 border border-[var(--border-light)]">
                <div className="w-14 h-14 rounded-xl flex items-center justify-center mb-5 transition-all duration-300 group-hover:scale-110" style={{ backgroundColor: `${feature.color}15` }}>
                  <feature.icon className="w-7 h-7" style={{ color: feature.color }} />
                </div>
                <h3 className="text-lg font-bold mb-3 font-['Playfair_Display'] text-[var(--text)]">{feature.title}</h3>
                <p className="text-sm text-[var(--text-light)] leading-relaxed">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ========== SUCCESS STORIES ========== */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="inline-block px-4 py-1.5 bg-[var(--accent)]/10 text-[var(--accent-dark)] rounded-full text-sm font-medium mb-4">Happy Endings</span>
            <h2 className="text-3xl lg:text-5xl font-bold font-['Playfair_Display']">Success Stories</h2>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="bg-[var(--bg)] rounded-3xl p-8 lg:p-12 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-40 h-40 bg-[var(--primary)]/5 rounded-full -translate-y-1/2 translate-x-1/2"></div>
              <div className="relative flex flex-col md:flex-row gap-8 items-center text-left">
                <div className="w-full md:w-1/3 aspect-square rounded-2xl overflow-hidden shadow-md">
                  <img src={successStories[currentStory].image} alt={successStories[currentStory].name} className="w-full h-full object-cover" />
                </div>
                <div className="w-full md:w-2/3">
                  <h3 className="text-3xl font-bold font-['Playfair_Display'] mb-2">{successStories[currentStory].name}</h3>
                  <p className="text-[var(--primary)] font-medium text-sm mb-4 uppercase tracking-wider">{successStories[currentStory].species}</p>
                  <p className="text-[var(--text-light)] text-lg lg:text-xl leading-relaxed italic">&quot;{successStories[currentStory].story}&quot;</p>
                  <div className="flex gap-2 mt-8">
                    {successStories.map((_, i) => (
                      <button key={i} onClick={() => setCurrentStory(i)}
                        className={`w-3 h-3 rounded-full transition-all duration-300 ${i === currentStory ? 'bg-[var(--primary)] w-8' : 'bg-[var(--primary)]/20'}`} />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========== CTA ========== */}
      <section className="py-24 gradient-primary relative overflow-hidden">
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg width='40' height='40' xmlns='http://www.w3.org/2000/svg'%3E%3Ccircle cx='20' cy='20' r='2' fill='white'/%3E%3C/svg%3E")` }}></div>
        <div className="relative max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl lg:text-5xl font-bold text-white mb-6 font-['Playfair_Display']">Ready to Make a Difference?</h2>
          <p className="text-white/80 text-lg mb-10 max-w-2xl mx-auto">Whether you adopt, volunteer, or donate — every action counts. Join our community of animal lovers today.</p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link to="/register" className="inline-flex items-center gap-2 px-8 py-4 bg-[var(--accent)] text-[var(--bg-dark)] font-semibold rounded-xl hover:bg-[var(--accent-light)] transition-all duration-300 hover:-translate-y-0.5">
              Get Started <ArrowRight className="w-5 h-5" />
            </Link>
            <Link to="/donate" className="inline-flex items-center gap-2 px-8 py-4 bg-white/15 text-white font-semibold rounded-xl border border-white/30 hover:bg-white/25 transition-all duration-300 hover:-translate-y-0.5">
              <Heart className="w-5 h-5" /> Donate Now
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;

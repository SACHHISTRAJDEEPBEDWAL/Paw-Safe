// ========================================
// BROWSE PETS PAGE
// ========================================
import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { petsAPI } from '../../services/api';
import { Search, Filter, Heart, MapPin, Calendar, ChevronDown, Grid3X3, List, X } from 'lucide-react';
import toast from 'react-hot-toast';

const speciesEmoji = { dog: '🐕', cat: '🐱', bird: '🐦', rabbit: '🐰', other: '🐾' };

const PetCard = ({ pet }) => {
  const [liked, setLiked] = useState(false);
  const age = pet.age_years ? `${pet.age_years}y` : '' + (pet.age_months ? ` ${pet.age_months}m` : '');

  return (
    <div className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1 border border-[var(--border-light)]">
      <div className="relative h-56 bg-[var(--primary-50)] overflow-hidden">
        {pet.primary_image ? (
          <img src={pet.primary_image} alt={pet.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-6xl">{speciesEmoji[pet.species] || '🐾'}</div>
        )}
        <button onClick={async (e) => { 
          e.preventDefault(); 
          if(!liked) {
            try {
              await petsAPI.expressInterest(pet.id);
              toast.success(`Facility notified about your interest in ${pet.name}!`);
            } catch (err) {
              toast.error('Failed to notify facility, but marked as favorite.');
            }
          }
          setLiked(!liked); 
        }}
          className="absolute top-3 right-3 w-10 h-10 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center shadow-sm hover:scale-110 transition">
          <Heart className={`w-5 h-5 ${liked ? 'fill-red-500 text-red-500' : 'text-gray-400'}`} />
        </button>
        <div className="absolute top-3 left-3 px-3 py-1 bg-[var(--primary)] text-white text-xs font-semibold rounded-full capitalize">{pet.species}</div>
        {pet.vaccination_status === 'complete' && (
          <div className="absolute bottom-3 left-3 px-2.5 py-1 bg-green-600 text-white text-xs font-bold rounded-full shadow-sm flex items-center gap-1">✓ Vaccinated</div>
        )}
        {pet.vaccination_status === 'partial' && (
          <div className="absolute bottom-3 left-3 px-2.5 py-1 bg-amber-500 text-white text-xs font-bold rounded-full shadow-sm flex items-center gap-1">⚠ Partially Vaccinated</div>
        )}
        {pet.vaccination_status === 'none' && (
          <div className="absolute bottom-3 left-3 px-2.5 py-1 bg-red-500 text-white text-xs font-bold rounded-full shadow-sm flex items-center gap-1">✗ Not Vaccinated</div>
        )}
      </div>
      <div className="p-5">
        <div className="flex items-start justify-between mb-2">
          <h3 className="text-lg font-bold font-['Playfair_Display'] text-[var(--text)]">{pet.name}</h3>
          <span className="text-[var(--primary)] font-bold text-sm">₹{pet.adoption_fee}</span>
        </div>
        <p className="text-sm text-[var(--text-light)] mb-3">{pet.breed || 'Mixed Breed'} • {pet.gender} • {age || 'Unknown age'}</p>
        {pet.shelter_location && (
          <div className="flex items-center gap-1.5 text-xs text-[var(--text-muted)] mb-4">
            <MapPin className="w-3.5 h-3.5" />
            <span>{pet.shelter_location}</span>
          </div>
        )}
        <Link to={`/pets/${pet.id}`}
          className="block w-full py-2.5 text-center bg-[var(--primary-50)] text-[var(--primary)] rounded-xl font-medium text-sm hover:bg-[var(--primary)] hover:text-white transition-all duration-300">
          View Details
        </Link>
      </div>
    </div>
  );
};

const BrowsePets = () => {
  const [pets, setPets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({ species: '', gender: '', size: '', vaccination_status: '', search: '', sort: 'newest' });
  const [showFilters, setShowFilters] = useState(false);
  const [pagination, setPagination] = useState({ page: 1, totalPages: 1, total: 0 });

  const fetchPets = async (page = 1) => {
    setLoading(true);
    try {
      const params = { page, limit: 12 };
      if (filters.species) params.species = filters.species;
      if (filters.gender) params.gender = filters.gender;
      if (filters.size) params.size = filters.size;
      if (filters.vaccination_status) params.vaccination_status = filters.vaccination_status;
      if (filters.search) params.search = filters.search;
      if (filters.sort) params.sort = filters.sort;
      const res = await petsAPI.getAll(params);
      setPets(res.data.data.pets);
      setPagination(res.data.data.pagination);
    } catch (err) {
      toast.error('Failed to load pets');
      // Fallback sample data for demo
      setPets([
        { id: 1, name: 'Buddy', species: 'dog', breed: 'Golden Retriever', age_years: 3, age_months: 0, gender: 'male', size: 'large', adoption_fee: 2500, shelter_location: 'Lavasa Animal Shelter', vaccination_status: 'complete', temperament: 'Friendly, Energetic' },
        { id: 2, name: 'Luna', species: 'cat', breed: 'Persian', age_years: 2, age_months: 6, gender: 'female', size: 'medium', adoption_fee: 1500, shelter_location: 'Lavasa Animal Shelter', vaccination_status: 'complete' },
        { id: 3, name: 'Rocky', species: 'dog', breed: 'German Shepherd', age_years: 4, age_months: 0, gender: 'male', size: 'large', adoption_fee: 3000, shelter_location: 'Lavasa City Shelter', vaccination_status: 'complete' },
        { id: 4, name: 'Whiskers', species: 'cat', breed: 'Tabby', age_years: 1, age_months: 3, gender: 'male', size: 'small', adoption_fee: 800, shelter_location: 'Lavasa Animal Shelter', vaccination_status: 'partial' },
        { id: 5, name: 'Coco', species: 'rabbit', breed: 'Holland Lop', age_years: 1, age_months: 0, gender: 'female', size: 'small', adoption_fee: 1200, shelter_location: 'Lavasa Animal Shelter', vaccination_status: 'complete' },
        { id: 6, name: 'Sky', species: 'bird', breed: 'Budgerigar', age_years: 0, age_months: 8, gender: 'male', size: 'small', adoption_fee: 500, shelter_location: 'Lavasa City Shelter', vaccination_status: 'complete' },
      ]);
    } finally { setLoading(false); }
  };

  useEffect(() => { fetchPets(); }, []);
  useEffect(() => { fetchPets(1); }, [filters.species, filters.gender, filters.size, filters.vaccination_status, filters.sort]);

  const handleSearch = (e) => {
    e.preventDefault();
    fetchPets(1);
  };

  const clearFilters = () => setFilters({ species: '', gender: '', size: '', vaccination_status: '', search: '', sort: 'newest' });
  const activeFilterCount = [filters.species, filters.gender, filters.size, filters.vaccination_status].filter(Boolean).length;

  return (
    <div className="min-h-screen bg-[var(--bg)] pt-24 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-10">
          <h1 className="text-3xl lg:text-5xl font-bold font-['Playfair_Display'] mb-3">Find Your Perfect Companion</h1>
          <p className="text-[var(--text-light)] text-lg max-w-2xl mx-auto">Browse through our rescued animals ready for their forever homes.</p>
        </div>

        {/* Search & Filter Bar */}
        <div className="bg-white rounded-2xl shadow-sm border border-[var(--border-light)] p-4 mb-8">
          <div className="flex flex-col sm:flex-row gap-3">
            <form onSubmit={handleSearch} className="flex-1 relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[var(--text-muted)]" />
              <input type="text" value={filters.search} onChange={e => setFilters({...filters, search: e.target.value})}
                placeholder="Search by name or breed..." className="w-full pl-12 pr-4 py-3 bg-[var(--bg)] rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[var(--primary)]/20" />
            </form>
            <button onClick={() => setShowFilters(!showFilters)}
              className={`flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-medium transition ${showFilters ? 'bg-[var(--primary)] text-white' : 'bg-[var(--bg)] text-[var(--text)] hover:bg-gray-100'}`}>
              <Filter className="w-4 h-4" /> Filters {activeFilterCount > 0 && <span className="w-5 h-5 bg-[var(--secondary)] text-white rounded-full text-xs flex items-center justify-center">{activeFilterCount}</span>}
            </button>
          </div>

          {showFilters && (
            <div className="mt-4 pt-4 border-t border-[var(--border)] grid grid-cols-2 sm:grid-cols-5 gap-3 animate-fadeIn">
              <select value={filters.species} onChange={e => setFilters({...filters, species: e.target.value})}
                className="py-2.5 px-3 bg-[var(--bg)] rounded-xl text-sm border-none focus:ring-2 focus:ring-[var(--primary)]/20">
                <option value="">All Species</option>
                <option value="dog">🐕 Dogs</option><option value="cat">🐱 Cats</option>
                <option value="bird">🐦 Birds</option><option value="rabbit">🐰 Rabbits</option><option value="other">🐾 Other</option>
              </select>
              <select value={filters.gender} onChange={e => setFilters({...filters, gender: e.target.value})}
                className="py-2.5 px-3 bg-[var(--bg)] rounded-xl text-sm border-none focus:ring-2 focus:ring-[var(--primary)]/20">
                <option value="">All Genders</option><option value="male">Male</option><option value="female">Female</option>
              </select>
              <select value={filters.size} onChange={e => setFilters({...filters, size: e.target.value})}
                className="py-2.5 px-3 bg-[var(--bg)] rounded-xl text-sm border-none focus:ring-2 focus:ring-[var(--primary)]/20">
                <option value="">All Sizes</option><option value="small">Small</option><option value="medium">Medium</option><option value="large">Large</option>
              </select>
              <select value={filters.vaccination_status} onChange={e => setFilters({...filters, vaccination_status: e.target.value})}
                className="py-2.5 px-3 bg-[var(--bg)] rounded-xl text-sm border-none focus:ring-2 focus:ring-[var(--primary)]/20">
                <option value="">Vaccination Status</option>
                <option value="none">Not Vaccinated</option>
                <option value="partial">Partially Vaccinated</option>
                <option value="complete">Fully Vaccinated</option>
                <option value="unknown">Unknown</option>
              </select>
              {activeFilterCount > 0 ? (
                <button onClick={clearFilters} className="flex items-center justify-center gap-1 text-sm text-[var(--secondary)] font-medium hover:underline">
                  <X className="w-4 h-4" /> Clear All
                </button>
              ) : (
                <div />
              )}
            </div>
          )}
        </div>

        {/* Results count */}
        <p className="text-sm text-[var(--text-light)] mb-6">{pagination.total || pets.length} pets found</p>

        {/* Pet Grid */}
        {loading ? (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {[...Array(8)].map((_, i) => (
              <div key={i} className="bg-white rounded-2xl overflow-hidden"><div className="h-56 skeleton" /><div className="p-5 space-y-3"><div className="h-5 skeleton w-2/3" /><div className="h-4 skeleton w-1/2" /><div className="h-10 skeleton mt-4" /></div></div>
            ))}
          </div>
        ) : pets.length === 0 ? (
          <div className="text-center py-20">
            <div className="text-6xl mb-4">🔍</div>
            <h3 className="text-xl font-bold font-['Playfair_Display'] mb-2">No pets found</h3>
            <p className="text-[var(--text-light)]">Try adjusting your filters or search terms.</p>
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {pets.map(pet => <PetCard key={pet.id} pet={pet} />)}
          </div>
        )}
      </div>
    </div>
  );
};

export default BrowsePets;

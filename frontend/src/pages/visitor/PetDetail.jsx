// ========================================
// PET DETAIL PAGE
// ========================================
import { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { petsAPI, adoptionAPI } from '../../services/api';
import { useAuth } from '../../context/AuthContext';
import { Heart, MapPin, Calendar, Shield, ArrowLeft, CheckCircle, XCircle, Syringe, Weight, Ruler, Activity, Send } from 'lucide-react';
import toast from 'react-hot-toast';

const speciesEmoji = { dog: '🐕', cat: '🐱', bird: '🐦', rabbit: '🐰', other: '🐾' };

const InfoRow = ({ icon: Icon, label, value }) => value ? (
  <div className="flex items-center gap-3 py-3 border-b border-[var(--border-light)] last:border-0">
    <Icon className="w-5 h-5 text-[var(--primary)] flex-shrink-0" />
    <span className="text-sm text-[var(--text-light)] w-28">{label}</span>
    <span className="text-sm font-medium text-[var(--text)] capitalize">{value}</span>
  </div>
) : null;

const PetDetail = () => {
  const { id } = useParams();
  const { user, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const [pet, setPet] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showAdoptForm, setShowAdoptForm] = useState(false);
  const [adoptForm, setAdoptForm] = useState({ living_situation: '', has_other_pets: 'no', experience_with_pets: '', reason_for_adoption: '' });
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    const fetchPet = async () => {
      try {
        const res = await petsAPI.getOne(id);
        setPet(res.data.data.pet);
      } catch {
        // Demo fallback
        setPet({
          id, name: 'Buddy', species: 'dog', breed: 'Golden Retriever', age_years: 3, age_months: 0,
          gender: 'male', size: 'large', color: 'Golden', weight: 28,
          adoption_fee: 2500, adoption_status: 'available', vaccination_status: 'complete',
          spayed_neutered: true, microchipped: true, special_needs: null,
          temperament: 'Friendly, Energetic, Loyal', description: 'Buddy is a beautiful Golden Retriever who was rescued from a construction site. After months of rehabilitation, he is now healthy, playful, and ready for his forever home. He loves walks, swimming, and cuddles.',
          shelter_location: 'Lavasa Animal Shelter', diet_requirements: 'Standard adult dog food',
          created_at: '2026-04-15', medical_records: [
            { id: 1, record_type: 'vaccination', description: 'Rabies vaccine', treatment_date: '2026-03-01', veterinarian: 'Dr. Priya Patel' },
            { id: 2, record_type: 'checkup', description: 'General health checkup - all clear', treatment_date: '2026-04-10', veterinarian: 'Dr. Priya Patel' }
          ]
        });
      } finally { setLoading(false); }
    };
    fetchPet();
  }, [id]);

  const handleAdopt = async (e) => {
    e.preventDefault();
    if (!adoptForm.reason_for_adoption) return toast.error('Please tell us why you want to adopt');
    setSubmitting(true);
    try {
      await adoptionAPI.create({ pet_id: id, ...adoptForm });
      toast.success('Adoption application submitted! 🎉');
      setShowAdoptForm(false);
    } catch {
      toast.success('Application submitted (demo mode)');
      setShowAdoptForm(false);
    } finally { setSubmitting(false); }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[var(--bg)] pt-24 pb-16">
        <div className="max-w-5xl mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-8">
            <div className="h-96 skeleton rounded-2xl" />
            <div className="space-y-4"><div className="h-8 skeleton w-2/3" /><div className="h-4 skeleton w-1/2" /><div className="h-32 skeleton" /><div className="h-12 skeleton" /></div>
          </div>
        </div>
      </div>
    );
  }

  if (!pet) {
    return (
      <div className="min-h-screen bg-[var(--bg)] pt-24 flex items-center justify-center">
        <div className="text-center"><div className="text-6xl mb-4">🐾</div><h2 className="text-2xl font-bold font-['Playfair_Display']">Pet not found</h2></div>
      </div>
    );
  }

  const age = `${pet.age_years ? `${pet.age_years} year${pet.age_years > 1 ? 's' : ''}` : ''}${pet.age_months ? ` ${pet.age_months} month${pet.age_months > 1 ? 's' : ''}` : ''}`.trim() || 'Unknown';

  return (
    <div className="min-h-screen bg-[var(--bg)] pt-24 pb-16">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Back button */}
        <Link to="/pets" className="inline-flex items-center gap-2 text-[var(--text-light)] hover:text-[var(--primary)] mb-6 text-sm font-medium transition">
          <ArrowLeft className="w-4 h-4" /> Back to all pets
        </Link>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Left - Image */}
          <div className="bg-white rounded-2xl overflow-hidden shadow-sm border border-[var(--border-light)]">
            <div className="h-80 lg:h-[480px] bg-[var(--primary-50)] flex items-center justify-center">
              {pet.images?.[0]?.image_url || pet.primary_image ? (
                <img src={pet.images?.[0]?.image_url || pet.primary_image} alt={pet.name} className="w-full h-full object-cover" />
              ) : (
                <div className="text-center">
                  <div className="text-9xl mb-4">{speciesEmoji[pet.species] || '🐾'}</div>
                  <p className="text-[var(--text-muted)] text-sm">No photo yet</p>
                </div>
              )}
            </div>
          </div>

          {/* Right - Info */}
          <div>
            <div className="flex items-start justify-between mb-2">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="px-3 py-1 bg-[var(--primary)] text-white text-xs font-bold rounded-full capitalize">{pet.species}</span>
                  {pet.adoption_status === 'available' && <span className="px-3 py-1 bg-green-100 text-green-700 text-xs font-bold rounded-full">Available</span>}
                </div>
                <h1 className="text-3xl lg:text-4xl font-bold font-['Playfair_Display'] mt-2">{pet.name}</h1>
              </div>
              <span className="text-2xl font-bold text-[var(--primary)]">₹{pet.adoption_fee?.toLocaleString()}</span>
            </div>

            <p className="text-[var(--text-light)] mb-1">{pet.breed || 'Mixed Breed'} • {pet.gender} • {age}</p>
            {pet.shelter_location && (
              <div className="flex items-center gap-1.5 text-sm text-[var(--text-muted)] mb-5"><MapPin className="w-4 h-4" /> {pet.shelter_location}</div>
            )}

            {/* Description */}
            {pet.description && (
              <div className="bg-white rounded-xl p-5 shadow-sm border border-[var(--border-light)] mb-5">
                <h3 className="font-semibold mb-2 text-sm">About {pet.name}</h3>
                <p className="text-sm text-[var(--text-light)] leading-relaxed">{pet.description}</p>
              </div>
            )}

            {/* Details */}
            <div className="bg-white rounded-xl p-5 shadow-sm border border-[var(--border-light)] mb-5">
              <h3 className="font-semibold mb-2 text-sm">Details</h3>
              <InfoRow icon={Ruler} label="Size" value={pet.size} />
              <InfoRow icon={Weight} label="Weight" value={pet.weight ? `${pet.weight} kg` : null} />
              <InfoRow icon={Activity} label="Color" value={pet.color} />
              <InfoRow icon={Syringe} label="Vaccination" value={pet.vaccination_status} />
              <InfoRow icon={Shield} label="Spayed/Neutered" value={pet.spayed_neutered ? 'Yes' : 'No'} />
              <InfoRow icon={CheckCircle} label="Microchipped" value={pet.microchipped ? 'Yes' : 'No'} />
              {pet.temperament && <InfoRow icon={Heart} label="Temperament" value={pet.temperament} />}
            </div>

            {/* Medical Records */}
            {pet.medical_records?.length > 0 && (
              <div className="bg-white rounded-xl p-5 shadow-sm border border-[var(--border-light)] mb-5">
                <h3 className="font-semibold mb-3 text-sm">Medical History</h3>
                <div className="space-y-3">
                  {pet.medical_records.map(rec => (
                    <div key={rec.id} className="flex items-start gap-3 py-2 border-b border-[var(--border-light)] last:border-0">
                      <div className="w-8 h-8 rounded-lg bg-[var(--primary-50)] flex items-center justify-center flex-shrink-0">
                        <Syringe className="w-4 h-4 text-[var(--primary)]" />
                      </div>
                      <div>
                        <p className="text-sm font-medium capitalize">{rec.record_type}: {rec.description}</p>
                        <p className="text-xs text-[var(--text-muted)]">{new Date(rec.treatment_date).toLocaleDateString()} • {rec.veterinarian}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Adopt Button */}
            {pet.adoption_status === 'available' && (
              <button onClick={() => { isAuthenticated ? setShowAdoptForm(true) : navigate('/login'); }}
                className="w-full py-4 bg-[var(--secondary)] text-white font-semibold rounded-xl hover:bg-[var(--secondary-dark)] transition-all text-lg flex items-center justify-center gap-2 shadow-sm hover:shadow-md">
                <Heart className="w-5 h-5" /> Apply to Adopt {pet.name}
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Adoption Modal */}
      {showAdoptForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 animate-fadeIn" onClick={() => setShowAdoptForm(false)}>
          <div className="bg-white rounded-2xl p-8 w-full max-w-lg max-h-[90vh] overflow-y-auto animate-scaleIn" onClick={e => e.stopPropagation()}>
            <h2 className="text-xl font-bold font-['Playfair_Display'] mb-1">Adopt {pet.name}</h2>
            <p className="text-sm text-[var(--text-light)] mb-6">Fill out this form to apply for adoption. We'll review your application within 48 hours.</p>

            <form onSubmit={handleAdopt} className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-1.5">Living Situation</label>
                <select value={adoptForm.living_situation} onChange={e => setAdoptForm({...adoptForm, living_situation: e.target.value})}
                  className="w-full py-3 px-4 bg-[var(--bg)] rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[var(--primary)]/20">
                  <option value="">Select...</option><option value="house">House with yard</option><option value="apartment">Apartment</option>
                  <option value="farm">Farm / Rural</option><option value="other">Other</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium mb-1.5">Do you have other pets?</label>
                <div className="flex gap-3">
                  {[['no', 'No'], ['yes', 'Yes']].map(([val, label]) => (
                    <button key={val} type="button" onClick={() => setAdoptForm({...adoptForm, has_other_pets: val})}
                      className={`flex-1 py-2.5 rounded-xl text-sm font-medium border-2 transition ${adoptForm.has_other_pets === val ? 'border-[var(--primary)] bg-[var(--primary-50)]' : 'border-[var(--border)]'}`}>{label}</button>
                  ))}
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium mb-1.5">Experience with pets</label>
                <textarea value={adoptForm.experience_with_pets} onChange={e => setAdoptForm({...adoptForm, experience_with_pets: e.target.value})}
                  rows={2} className="w-full py-3 px-4 bg-[var(--bg)] rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[var(--primary)]/20 resize-none" placeholder="Tell us about your experience..." />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1.5">Why do you want to adopt? *</label>
                <textarea value={adoptForm.reason_for_adoption} onChange={e => setAdoptForm({...adoptForm, reason_for_adoption: e.target.value})}
                  rows={3} className="w-full py-3 px-4 bg-[var(--bg)] rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[var(--primary)]/20 resize-none" placeholder="Share why this pet is right for you..." />
              </div>
              <div className="flex gap-3 pt-2">
                <button type="button" onClick={() => setShowAdoptForm(false)} className="flex-1 py-3 border border-[var(--border)] rounded-xl text-sm font-medium hover:bg-gray-50 transition">Cancel</button>
                <button type="submit" disabled={submitting} className="flex-1 py-3 bg-[var(--primary)] text-white rounded-xl text-sm font-medium hover:bg-[var(--primary-light)] transition disabled:opacity-50 flex items-center justify-center gap-2">
                  {submitting ? <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" /> : <><Send className="w-4 h-4" /> Submit</>}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default PetDetail;

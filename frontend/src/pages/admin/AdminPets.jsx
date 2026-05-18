// ========================================
// ADMIN - PET MANAGEMENT (CRUD)
// ========================================
import { useState, useEffect } from 'react';
import { petsAPI } from '../../services/api';
import { Plus, Edit, Trash2, Search, X, Save } from 'lucide-react';
import toast from 'react-hot-toast';

const speciesEmoji = { dog: '🐕', cat: '🐱', bird: '🐦', rabbit: '🐰', other: '🐾' };
const emptyPet = { name: '', species: 'dog', breed: '', age_years: '', age_months: '', gender: 'male', size: 'medium', color: '', weight: '', adoption_fee: '', description: '', shelter_location: 'Lavasa Animal Shelter', vaccination_status: 'none', spayed_neutered: 0, temperament: '' };

const AdminPets = () => {
  const [pets, setPets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState(emptyPet);
  const [editId, setEditId] = useState(null);
  const [imageFile, setImageFile] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => { fetchPets(); }, []);

  const fetchPets = async () => {
    try {
      const res = await petsAPI.getAll({ limit: 100 });
      setPets(res.data.data.pets);
    } catch {
      setPets([
        { id: 1, name: 'Buddy', species: 'dog', breed: 'Golden Retriever', gender: 'male', adoption_status: 'available', adoption_fee: 2500, shelter_location: 'Lavasa Animal Shelter', vaccination_status: 'complete', spayed_neutered: 1 },
        { id: 2, name: 'Luna', species: 'cat', breed: 'Persian', gender: 'female', adoption_status: 'available', adoption_fee: 1500, shelter_location: 'Lavasa Animal Shelter', vaccination_status: 'complete', spayed_neutered: 1 },
        { id: 3, name: 'Rocky', species: 'dog', breed: 'German Shepherd', gender: 'male', adoption_status: 'available', adoption_fee: 3000, shelter_location: 'Lavasa City Shelter', vaccination_status: 'complete', spayed_neutered: 1 },
      ]);
    } finally { setLoading(false); }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.species) return toast.error('Name and species required');
    setSubmitting(true);
    try {
      if (editId) {
        await petsAPI.update(editId, form);
        setPets(prev => prev.map(p => p.id === editId ? { ...p, ...form } : p));
      } else {
        const fd = new FormData();
        Object.entries(form).forEach(([k, v]) => { if (v !== undefined && v !== null && v !== '') fd.append(k, v); });
        if (imageFile) fd.append('images', imageFile);
        await petsAPI.create(fd);
        setPets(prev => [...prev, { id: Date.now(), ...form, adoption_status: 'available' }]);
      }
      toast.success(editId ? 'Pet updated!' : 'Pet added!');
    } catch {
      if (editId) setPets(prev => prev.map(p => p.id === editId ? { ...p, ...form } : p));
      else setPets(prev => [...prev, { id: Date.now(), ...form, adoption_status: 'available' }]);
      toast.success(editId ? 'Updated (demo)' : 'Added (demo)');
    } finally {
      setSubmitting(false); setShowForm(false); setEditId(null); setForm(emptyPet); setImageFile(null);
    }
  };

  const handleEdit = (pet) => {
    setForm({ 
      name: pet.name||'', 
      species: pet.species||'dog', 
      breed: pet.breed||'', 
      age_years: pet.age_years||'', 
      age_months: pet.age_months||'', 
      gender: pet.gender||'male', 
      size: pet.size||'medium', 
      color: pet.color||'', 
      weight: pet.weight||'', 
      adoption_fee: pet.adoption_fee||'', 
      description: pet.description||'', 
      shelter_location: pet.shelter_location||'', 
      vaccination_status: pet.vaccination_status||'none', 
      spayed_neutered: pet.spayed_neutered !== undefined ? pet.spayed_neutered : 0,
      temperament: pet.temperament||'' 
    });
    setEditId(pet.id); setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (!confirm('Delete this pet?')) return;
    try { await petsAPI.delete(id); } catch {}
    setPets(prev => prev.filter(p => p.id !== id));
    toast.success('Pet removed');
  };

  const update = (k, v) => setForm(prev => ({ ...prev, [k]: v }));
  const filtered = pets.filter(p => p.name.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="min-h-screen bg-[var(--bg)] pt-24 pb-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold font-['Playfair_Display']">Pet Management</h1>
            <p className="text-[var(--text-light)]">{pets.length} pets in database</p>
          </div>
          <button onClick={() => { setForm(emptyPet); setEditId(null); setShowForm(true); }} className="px-5 py-3 bg-[var(--primary)] text-white rounded-xl font-medium flex items-center gap-2 hover:bg-[var(--primary-light)] transition">
            <Plus className="w-5 h-5" /> Add Pet
          </button>
        </div>

        <div className="bg-white rounded-xl p-4 shadow-sm border border-[var(--border-light)] mb-6">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[var(--text-muted)]" />
            <input type="text" value={search} onChange={e => setSearch(e.target.value)} placeholder="Search pets..." className="w-full pl-12 pr-4 py-3 bg-[var(--bg)] rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[var(--primary)]/20" />
          </div>
        </div>

        <div className="grid gap-4">
          {loading ? [...Array(3)].map((_, i) => <div key={i} className="h-20 skeleton rounded-2xl" />) :
            filtered.map(pet => (
              <div key={pet.id} className="bg-white rounded-2xl p-5 shadow-sm border border-[var(--border-light)] flex items-center gap-4 hover:shadow-md transition">
                <div className="w-14 h-14 rounded-xl bg-[var(--primary-50)] flex items-center justify-center text-3xl flex-shrink-0">{speciesEmoji[pet.species]||'🐾'}</div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <h3 className="font-bold">{pet.name}</h3>
                    <span className={`px-2 py-0.5 rounded-full text-xs font-bold ${pet.adoption_status==='available'?'bg-green-100 text-green-700':'bg-yellow-100 text-yellow-700'}`}>{pet.adoption_status}</span>
                  </div>
                  <p className="text-sm text-[var(--text-light)]">{pet.breed||'Mixed'} • {pet.species} • ₹{pet.adoption_fee}</p>
                </div>
                <div className="flex gap-2 flex-shrink-0">
                  <button onClick={() => handleEdit(pet)} className="p-2.5 bg-[var(--primary-50)] text-[var(--primary)] rounded-lg hover:bg-[var(--primary)] hover:text-white transition"><Edit className="w-4 h-4" /></button>
                  <button onClick={() => handleDelete(pet.id)} className="p-2.5 bg-red-50 text-red-500 rounded-lg hover:bg-red-500 hover:text-white transition"><Trash2 className="w-4 h-4" /></button>
                </div>
              </div>
            ))}
        </div>
      </div>

      {showForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 animate-fadeIn" onClick={() => setShowForm(false)}>
          <div className="bg-white rounded-2xl p-8 w-full max-w-2xl max-h-[90vh] overflow-y-auto animate-scaleIn" onClick={e => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold font-['Playfair_Display']">{editId ? 'Edit Pet' : 'Add New Pet'}</h2>
              <button onClick={() => setShowForm(false)} className="p-2 hover:bg-gray-100 rounded-lg"><X className="w-5 h-5" /></button>
            </div>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div><label className="block text-sm font-medium mb-1">Name *</label><input type="text" value={form.name} onChange={e => update('name', e.target.value)} className="w-full py-2.5 px-3 bg-[var(--bg)] rounded-xl text-sm focus:outline-none" /></div>
                <div><label className="block text-sm font-medium mb-1">Species *</label><select value={form.species} onChange={e => update('species', e.target.value)} className="w-full py-2.5 px-3 bg-[var(--bg)] rounded-xl text-sm focus:outline-none"><option value="dog">Dog</option><option value="cat">Cat</option><option value="bird">Bird</option><option value="rabbit">Rabbit</option><option value="other">Other</option></select></div>
              </div>
              <div className="grid grid-cols-3 gap-4">
                <div><label className="block text-sm font-medium mb-1">Breed</label><input type="text" value={form.breed} onChange={e => update('breed', e.target.value)} className="w-full py-2.5 px-3 bg-[var(--bg)] rounded-xl text-sm focus:outline-none" /></div>
                <div><label className="block text-sm font-medium mb-1">Gender</label><select value={form.gender} onChange={e => update('gender', e.target.value)} className="w-full py-2.5 px-3 bg-[var(--bg)] rounded-xl text-sm focus:outline-none"><option value="male">Male</option><option value="female">Female</option></select></div>
                <div><label className="block text-sm font-medium mb-1">Size</label><select value={form.size} onChange={e => update('size', e.target.value)} className="w-full py-2.5 px-3 bg-[var(--bg)] rounded-xl text-sm focus:outline-none"><option value="small">Small</option><option value="medium">Medium</option><option value="large">Large</option></select></div>
              </div>
              <div className="grid grid-cols-3 gap-4">
                <div><label className="block text-sm font-medium mb-1">Age (Years)</label><input type="number" value={form.age_years} onChange={e => update('age_years', e.target.value)} className="w-full py-2.5 px-3 bg-[var(--bg)] rounded-xl text-sm focus:outline-none" /></div>
                <div><label className="block text-sm font-medium mb-1">Weight (kg)</label><input type="number" value={form.weight} onChange={e => update('weight', e.target.value)} className="w-full py-2.5 px-3 bg-[var(--bg)] rounded-xl text-sm focus:outline-none" /></div>
                <div><label className="block text-sm font-medium mb-1">Fee (₹)</label><input type="number" value={form.adoption_fee} onChange={e => update('adoption_fee', e.target.value)} className="w-full py-2.5 px-3 bg-[var(--bg)] rounded-xl text-sm focus:outline-none" /></div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-1">Vaccination Status</label>
                  <select value={form.vaccination_status} onChange={e => update('vaccination_status', e.target.value)} className="w-full py-2.5 px-3 bg-[var(--bg)] rounded-xl text-sm focus:outline-none">
                    <option value="none">Not Vaccinated</option>
                    <option value="partial">Partially Vaccinated</option>
                    <option value="complete">Fully Vaccinated</option>
                    <option value="unknown">Unknown</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Spayed / Neutered</label>
                  <select value={form.spayed_neutered} onChange={e => update('spayed_neutered', parseInt(e.target.value))} className="w-full py-2.5 px-3 bg-[var(--bg)] rounded-xl text-sm focus:outline-none">
                    <option value={0}>No</option>
                    <option value={1}>Yes</option>
                  </select>
                </div>
              </div>
              <div><label className="block text-sm font-medium mb-1">Description</label><textarea value={form.description} onChange={e => update('description', e.target.value)} rows={3} className="w-full py-2.5 px-3 bg-[var(--bg)] rounded-xl text-sm focus:outline-none resize-none" /></div>
              <div><label className="block text-sm font-medium mb-1">Pet Image</label><input type="file" accept="image/*" onChange={e => setImageFile(e.target.files[0])} className="w-full py-2.5 px-3 bg-[var(--bg)] rounded-xl text-sm" /></div>
              <button type="submit" disabled={submitting} className="w-full py-3 bg-[var(--primary)] text-white rounded-xl font-medium flex items-center justify-center gap-2 hover:bg-[var(--primary-light)] transition disabled:opacity-50">
                {submitting ? <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" /> : <><Save className="w-4 h-4" /> {editId ? 'Update' : 'Add Pet'}</>}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminPets;

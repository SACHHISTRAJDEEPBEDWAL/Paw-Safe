import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { PawPrint, ArrowLeft, Heart, Shield } from 'lucide-react';
import { analyticsAPI, contentAPI } from '../../services/api';
import toast from 'react-hot-toast';

const ResourcePage = () => {
  const { topic } = useParams();
  const [stats, setStats] = useState({ adoptions: 0, rescued: 0 });
  const [approvedContent, setApprovedContent] = useState([]);
  const [formData, setFormData] = useState({ title: '', body: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    // Fetch stats for success stories
    if (topic === 'success-stories') {
      analyticsAPI.getPublicStats()
        .then(res => {
          if (res.data?.success) setStats(res.data.data);
        })
        .catch(err => console.log('Failed to fetch stats for resources', err));
    }

    // Fetch approved user submissions for this topic
    contentAPI.getApproved(topic)
      .then(res => {
        if (res.data?.success) setApprovedContent(res.data.data.content);
      })
      .catch(err => console.log('Failed to fetch approved content', err));
  }, [topic]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.title || !formData.body) return toast.error('Please fill all fields');
    setIsSubmitting(true);
    try {
      await contentAPI.submit({ topic, title: formData.title, body: formData.body });
      toast.success('Your content has been submitted and is pending admin approval!');
      setFormData({ title: '', body: '' });
    } catch (err) {
      toast.error('Failed to submit content. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const content = {
    'pet-care-tips': {
      title: 'Pet Care Tips',
      desc: 'Learn the best practices for taking care of your furry friends, from nutrition to daily exercises.',
      body: (
        <div className="text-left space-y-6 text-[var(--text)]">
          <div>
            <h3 className="text-xl font-bold mb-2 font-['Playfair_Display']">1. Balanced Nutrition</h3>
            <p>Providing a well-balanced diet is the cornerstone of pet health. Ensure your pet's food meets the nutritional standards set by veterinary associations. For dogs, a mix of high-quality dry kibble and wet food can provide necessary proteins and hydration. For cats, wet food is especially important as they naturally have a low thirst drive. Always consult your vet before introducing raw diets or human food, as some common human foods (like grapes, onions, and chocolate) are highly toxic to pets.</p>
          </div>
          <div>
            <h3 className="text-xl font-bold mb-2 font-['Playfair_Display']">2. Daily Exercise & Mental Stimulation</h3>
            <p>Physical activity is crucial to prevent obesity and related health issues. Dogs generally require 30 to 120 minutes of exercise daily, depending on their breed and age. Cats benefit from interactive play sessions (like feather wands or laser pointers) for at least 15-20 minutes a day. Beyond physical exercise, puzzle toys, snuffle mats, and training sessions provide essential mental stimulation to prevent destructive behavior.</p>
          </div>
          <div>
            <h3 className="text-xl font-bold mb-2 font-['Playfair_Display']">3. Preventative Healthcare</h3>
            <p>Don't wait for your pet to get sick before visiting the vet. Annual wellness exams, core vaccinations (like Rabies and Distemper), and regular parasite control (flea, tick, and heartworm prevention) are non-negotiable. Dental care is also critical; try to brush your pet's teeth several times a week using pet-safe toothpaste to prevent periodontal disease, which can affect their organs.</p>
          </div>
        </div>
      )
    },
    'volunteer-guide': {
      title: 'Volunteer Guide',
      desc: 'Discover how you can make a difference. Step-by-step guide on joining our rescue missions.',
      body: (
        <div className="text-left space-y-6 text-[var(--text)]">
          <div>
            <h3 className="text-xl font-bold mb-2 font-['Playfair_Display']">Why Volunteer With Us?</h3>
            <p>Volunteering at PawSafe is one of the most rewarding experiences you can have. As a non-profit rescue, we rely entirely on the dedication of our community to rescue, rehabilitate, and rehome vulnerable animals. Whether you can spare two hours a week or ten, your time directly saves lives.</p>
          </div>
          <div>
            <h3 className="text-xl font-bold mb-2 font-['Playfair_Display']">Available Volunteer Roles</h3>
            <ul className="list-disc pl-5 space-y-2">
              <li><strong>Rescue Response Team:</strong> On-call volunteers who travel to locations to safely capture and transport injured or stray animals.</li>
              <li><strong>Shelter Care:</strong> Help with daily feeding, cleaning enclosures, and socializing animals to prepare them for adoption.</li>
              <li><strong>Fostering:</strong> Provide a temporary, loving home for animals recovering from surgery, or young kittens/puppies that need constant care.</li>
              <li><strong>Event Coordination:</strong> Assist at our local adoption drives, fundraising events, and community education seminars.</li>
            </ul>
          </div>
          <div>
            <h3 className="text-xl font-bold mb-2 font-['Playfair_Display']">How to Get Started</h3>
            <p>First, create an account on our platform and navigate to your dashboard to complete the Volunteer Application Form. Once submitted, our team will review your application and invite you to an orientation session. During orientation, you will receive basic training on animal handling, safety protocols, and shelter operations.</p>
          </div>
        </div>
      )
    },
    'adoption-process': {
      title: 'Adoption Process',
      desc: 'Everything you need to know about bringing a new pet into your family.',
      body: (
        <div className="text-left space-y-6 text-[var(--text)]">
          <div>
            <h3 className="text-xl font-bold mb-2 font-['Playfair_Display']">1. Browse and Express Interest</h3>
            <p>Start by browsing our "Adopt a Pet" page to see the wonderful animals currently looking for a home. When you find a pet that matches your lifestyle, click the "Heart" button to express interest. Our team will receive an immediate notification and will contact you via email to begin the process.</p>
          </div>
          <div>
            <h3 className="text-xl font-bold mb-2 font-['Playfair_Display']">2. The Application & Interview</h3>
            <p>We will ask you to fill out a comprehensive adoption application. This helps us understand your living situation, past experience with pets, and your expectations. We want to ensure a perfect match for both you and the animal. A brief phone or in-person interview will follow to discuss your application.</p>
          </div>
          <div>
            <h3 className="text-xl font-bold mb-2 font-['Playfair_Display']">3. Meet and Greet</h3>
            <p>If your application is approved, we will schedule a meet-and-greet at our facility. If you already have dogs, we highly recommend bringing them along to ensure they get along with the new addition. This is your chance to interact with the pet and ask our caretakers any questions.</p>
          </div>
          <div>
            <h3 className="text-xl font-bold mb-2 font-['Playfair_Display']">4. Finalizing the Adoption</h3>
            <p>Once you are confident in your decision, you will sign the adoption contract and pay the adoption fee (which covers vaccinations, spaying/neutering, and microchipping). We will provide you with all medical records and a starter kit. Remember, our support doesn't end on adoption day; we are always here to help you through the transition!</p>
          </div>
        </div>
      )
    },
    'emergency-help': {
      title: 'Emergency Help',
      desc: 'What to do when you find an injured animal or if your pet has a medical emergency.',
      body: (
        <div className="text-left space-y-6 text-[var(--text)]">
          <div className="p-4 bg-red-50 border-l-4 border-red-500 rounded-r-lg mb-6">
            <h3 className="text-red-700 font-bold mb-1">IMMEDIATE ACTION REQUIRED?</h3>
            <p className="text-red-600 text-sm">If an animal's life is in immediate danger, please go to the "Rescue" page and submit a Critical Priority Rescue Request immediately.</p>
          </div>
          <div>
            <h3 className="text-xl font-bold mb-2 font-['Playfair_Display']">Finding an Injured Stray</h3>
            <p>If you find an injured stray animal, your safety comes first. Injured animals are often scared and in pain, which can cause them to bite or scratch aggressively. Do not attempt to move the animal unless they are in immediate danger (like in the middle of a road). Call our rescue hotline or submit a report through our website. If possible, stay near the animal to keep them calm and direct the rescue team when they arrive.</p>
          </div>
          <div>
            <h3 className="text-xl font-bold mb-2 font-['Playfair_Display']">Pet Poisoning</h3>
            <p>If you suspect your pet has ingested something toxic (chocolate, rat poison, certain plants, antifreeze), time is of the essence. Do NOT induce vomiting unless explicitly instructed by a veterinarian, as some toxins can cause more damage coming back up. Call your local emergency vet clinic immediately and bring the packaging of the ingested substance with you.</p>
          </div>
          <div>
            <h3 className="text-xl font-bold mb-2 font-['Playfair_Display']">Heatstroke</h3>
            <p>Heatstroke is extremely common and fatal in pets left in cars or exercised during hot days. Symptoms include excessive panting, drooling, lethargy, and collapse. Immediately move the pet to a cool, shaded area. Apply cool (not ice-cold) water to their belly, paws, and ears, and offer small amounts of water to drink. Transport them to an emergency vet immediately, keeping the car AC on high.</p>
          </div>
        </div>
      )
    },
    'success-stories': {
      title: 'Success Stories',
      desc: 'Heartwarming tales of rescued animals finding their forever homes.',
      body: (
        <div className="text-left space-y-8 text-[var(--text)]">
          
          <div className="flex flex-col sm:flex-row gap-4 mb-8">
            <div className="flex-1 bg-[var(--primary-50)] rounded-2xl p-6 border border-[var(--primary-100)] flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-[var(--primary)] flex items-center justify-center text-white">
                <Heart className="w-6 h-6" />
              </div>
              <div>
                <p className="text-sm font-medium text-[var(--primary-light)]">Total Adoptions (Live)</p>
                <h3 className="text-3xl font-bold font-['Playfair_Display'] text-[var(--primary)]">{stats.adoptions}</h3>
              </div>
            </div>
            
            <div className="flex-1 bg-blue-50 rounded-2xl p-6 border border-blue-100 flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-blue-500 flex items-center justify-center text-white">
                <Shield className="w-6 h-6" />
              </div>
              <div>
                <p className="text-sm font-medium text-blue-600">Total Animals Rescued (Live)</p>
                <h3 className="text-3xl font-bold font-['Playfair_Display'] text-blue-700">{stats.rescued}</h3>
              </div>
            </div>
          </div>

          <div className="border border-[var(--border)] p-6 rounded-2xl bg-white shadow-sm">
            <h3 className="text-xl font-bold mb-2 font-['Playfair_Display'] text-[var(--primary)]">Max's Miraculous Recovery</h3>
            <p className="mb-4">Max, an older Golden Retriever mix, was found tied to a fence during a severe thunderstorm. He was malnourished, covered in ticks, and terrified of human touch. Our rescue team brought him in and started an intensive rehabilitation program. Over three months, with the help of dedicated volunteers, Max learned to trust again. Today, Max lives with a loving family and works as a therapy dog, visiting local schools to help children with reading difficulties!</p>
          </div>
          <div className="border border-[var(--border)] p-6 rounded-2xl bg-white shadow-sm">
            <h3 className="text-xl font-bold mb-2 font-['Playfair_Display'] text-[var(--primary)]">The Trio of Kittens</h3>
            <p className="mb-4">We received an emergency call about three newborn kittens trapped inside a car engine. After a delicate two-hour extraction process involving local mechanics, the kittens were saved but required round-the-clock bottle feeding. One of our amazing foster volunteers stepped up and cared for them for 8 weeks. Miraculously, all three kittens were adopted together by a young couple who couldn't bear to separate them.</p>
          </div>
          <div className="border border-[var(--border)] p-6 rounded-2xl bg-white shadow-sm">
            <h3 className="text-xl font-bold mb-2 font-['Playfair_Display'] text-[var(--primary)]">Bella's Second Chance</h3>
            <p className="mb-4">Bella was surrendered to a high-kill shelter because her previous owners couldn't afford a necessary surgery for her broken leg. PawSafe intervened just hours before she was scheduled to be put down. Thanks to generous donations from our community, we funded her orthopedic surgery. Bella completely recovered and was adopted by the veterinary technician who assisted in her surgery!</p>
          </div>
        </div>
      )
    }
  };

  const data = content[topic] || { title: 'Resource Hub', desc: 'Explore all our helpful materials and guides.', body: <p>Select a valid resource topic from the footer.</p> };

  return (
    <div className="min-h-screen bg-[var(--bg)] pt-24 pb-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link to="/" className="inline-flex items-center gap-2 text-[var(--primary)] font-medium mb-8 hover:underline">
          <ArrowLeft className="w-4 h-4" /> Back to Home
        </Link>
        
        <div className="bg-white rounded-3xl p-8 md:p-12 shadow-sm border border-[var(--border-light)] text-center animate-fadeInUp">
          <div className="w-20 h-20 bg-[var(--primary-50)] text-[var(--primary)] rounded-full flex items-center justify-center mx-auto mb-6">
            <PawPrint className="w-10 h-10" />
          </div>
          <h1 className="text-4xl font-bold font-['Playfair_Display'] mb-4">{data.title}</h1>
          <p className="text-lg text-[var(--text-light)] max-w-2xl mx-auto leading-relaxed mb-10 pb-10 border-b border-[var(--border)]">
            {data.desc}
          </p>
          
          <div className="mt-8 text-left">
            {data.body}
            
            {/* Render Approved User Content */}
            {approvedContent.length > 0 && (
              <div className="mt-12 space-y-6">
                <h2 className="text-2xl font-bold font-['Playfair_Display'] text-[var(--primary)] mb-6 border-t border-[var(--border)] pt-8">Community Contributions</h2>
                {approvedContent.map(item => (
                  <div key={item.id} className="border border-[var(--border)] p-6 rounded-2xl bg-white shadow-sm">
                    <h3 className="text-xl font-bold mb-2 font-['Playfair_Display'] text-[var(--primary)]">{item.title}</h3>
                    <p className="text-sm text-[var(--text-light)] mb-4">By {item.author_name || 'Community Member'} • {new Date(item.created_at).toLocaleDateString()}</p>
                    <p className="whitespace-pre-wrap">{item.body}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
          
          {/* Submission Form */}
          <div className="mt-16 pt-12 border-t border-[var(--border)] text-left">
            <h2 className="text-2xl font-bold font-['Playfair_Display'] mb-4">Have something to share?</h2>
            <p className="text-[var(--text-light)] mb-8">Whether you have a success story, a pet care tip, or emergency advice, you can submit it here. Our team will review and publish it!</p>
            
            <form onSubmit={handleSubmit} className="space-y-6 bg-[var(--bg)] p-8 rounded-2xl border border-[var(--border)]">
              <div>
                <label className="block text-sm font-medium text-[var(--text)] mb-2">Title</label>
                <input type="text" value={formData.title} onChange={e => setFormData({...formData, title: e.target.value})}
                  className="w-full px-4 py-3 bg-white border border-[var(--border)] rounded-xl focus:outline-none focus:ring-2 focus:ring-[var(--primary)]/30 focus:border-[var(--primary)] transition"
                  placeholder="E.g., How I trained my rescue dog..." required />
              </div>
              <div>
                <label className="block text-sm font-medium text-[var(--text)] mb-2">Your Story / Content</label>
                <textarea value={formData.body} onChange={e => setFormData({...formData, body: e.target.value})}
                  className="w-full px-4 py-3 bg-white border border-[var(--border)] rounded-xl focus:outline-none focus:ring-2 focus:ring-[var(--primary)]/30 focus:border-[var(--primary)] transition"
                  rows="5" placeholder="Write your content here..." required />
              </div>
              <button type="submit" disabled={isSubmitting}
                className="w-full py-3 bg-[var(--primary)] text-white font-semibold rounded-xl hover:bg-[var(--primary-light)] transition disabled:opacity-50">
                {isSubmitting ? 'Submitting...' : 'Submit for Review'}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ResourcePage;

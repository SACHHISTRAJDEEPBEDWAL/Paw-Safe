// ========================================
// DATABASE SEEDER
// Run: node utils/seedDatabase.js
// ========================================
const bcrypt = require('bcrypt');
const { pool, testConnection } = require('../config/database');

const seed = async () => {
  const connected = await testConnection();
  if (!connected) { console.log('Cannot seed without DB.'); process.exit(1); }

  try {
    console.log('🌱 Seeding database...');
    const hash = await bcrypt.hash('Password123!', 10);

    // Clear existing data
    await pool.execute('SET FOREIGN_KEY_CHECKS = 0');
    const tables = ['activity_logs','notifications','donations','volunteer_availability','medical_records','lost_found_reports','adoption_applications','rescue_requests','pet_images','pets','users'];
    for (const t of tables) await pool.execute(`TRUNCATE TABLE ${t}`);
    await pool.execute('SET FOREIGN_KEY_CHECKS = 1');

    // Users
    await pool.execute(`INSERT INTO users (name, email, password_hash, role, phone, address, is_verified, status) VALUES
      ('Admin User', 'admin@pawsafe.com', ?, 'admin', '+91-9876543210', 'CHRIST University, Lavasa', TRUE, 'active'),
      ('Dr. Priya Sharma', 'priya@pawsafe.com', ?, 'employee', '+91-9876543211', 'Pune, Maharashtra', TRUE, 'active'),
      ('Rahul Mehra', 'rahul@pawsafe.com', ?, 'volunteer', '+91-9876543212', 'Lavasa, Pune', TRUE, 'active'),
      ('Ananya Desai', 'ananya@pawsafe.com', ?, 'visitor', '+91-9876543213', 'Mumbai, Maharashtra', TRUE, 'active'),
      ('Vikram Patel', 'vikram@pawsafe.com', ?, 'volunteer', '+91-9876543214', 'Pune, Maharashtra', TRUE, 'active')`,
      [hash, hash, hash, hash, hash]);
    console.log('✅ Users seeded');

    // Pets
    await pool.execute(`INSERT INTO pets (name, species, breed, age_years, age_months, gender, size, color, description, temperament, vaccination_status, spayed_neutered, status, adoption_fee, shelter_location, intake_date, created_by) VALUES
      ('Buddy', 'dog', 'Golden Retriever', 3, 0, 'male', 'large', 'Golden', 'Friendly and energetic Golden Retriever who loves playing fetch.', 'Friendly, Energetic, Loyal', 'complete', TRUE, 'available', 2500.00, 'Lavasa Animal Shelter', '2025-12-15', 1),
      ('Luna', 'cat', 'Persian', 2, 6, 'female', 'medium', 'White', 'Gentle Persian cat who enjoys lounging in sunny spots.', 'Calm, Affectionate', 'complete', TRUE, 'available', 1500.00, 'Lavasa Animal Shelter', '2026-01-10', 1),
      ('Rocky', 'dog', 'German Shepherd', 4, 0, 'male', 'large', 'Black & Tan', 'Trained and intelligent German Shepherd. Needs experienced owner.', 'Intelligent, Protective', 'complete', TRUE, 'available', 3000.00, 'Pune City Shelter', '2025-11-20', 2),
      ('Whiskers', 'cat', 'Tabby', 1, 3, 'male', 'small', 'Orange', 'Playful kitten who loves chasing toys.', 'Playful, Curious', 'partial', FALSE, 'available', 800.00, 'Lavasa Animal Shelter', '2026-02-05', 1),
      ('Coco', 'rabbit', 'Holland Lop', 1, 0, 'female', 'small', 'Brown & White', 'Adorable litter-trained rabbit. Perfect indoor companion.', 'Gentle, Calm', 'complete', TRUE, 'available', 1200.00, 'Lavasa Animal Shelter', '2026-03-01', 2),
      ('Sky', 'bird', 'Budgerigar', 0, 8, 'male', 'small', 'Blue', 'Beautiful budgie who loves to sing.', 'Cheerful, Active', 'complete', FALSE, 'available', 500.00, 'Pune City Shelter', '2026-02-20', 1),
      ('Daisy', 'dog', 'Labrador', 2, 0, 'female', 'large', 'Chocolate', 'Sweet house-trained Labrador who loves swimming.', 'Sweet, Gentle', 'complete', TRUE, 'foster', 2000.00, 'Lavasa Animal Shelter', '2025-10-15', 1),
      ('Simba', 'cat', 'Maine Coon', 3, 0, 'male', 'large', 'Ginger', 'Majestic Maine Coon. Gets along with other pets.', 'Friendly, Majestic', 'complete', TRUE, 'available', 2500.00, 'Pune City Shelter', '2026-01-25', 2)`);
    console.log('✅ Pets seeded');

    // Pet Images (Pinterest/Unsplash aesthetic)
    await pool.execute(`INSERT INTO pet_images (pet_id, image_url, is_primary) VALUES
      (1, 'https://images.unsplash.com/photo-1552053831-71594a27632d?auto=format&fit=crop&q=80&w=800', TRUE),
      (2, 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&q=80&w=800', TRUE),
      (3, 'https://images.pexels.com/photos/333083/pexels-photo-333083.jpeg?auto=compress&cs=tinysrgb&w=800', TRUE),
      (4, 'https://images.unsplash.com/photo-1573865526739-10659fec78a5?auto=format&fit=crop&q=80&w=800', TRUE),
      (5, 'https://images.pexels.com/photos/326012/pexels-photo-326012.jpeg?auto=compress&cs=tinysrgb&w=800', TRUE),
      (6, 'https://images.pexels.com/photos/1661179/pexels-photo-1661179.jpeg?auto=compress&cs=tinysrgb&w=800', TRUE),
      (7, 'https://images.unsplash.com/photo-1596492784531-6e6eb5ea9993?auto=format&fit=crop&q=80&w=800', TRUE),
      (8, 'https://images.unsplash.com/photo-1533738363-b7f9aef128ce?auto=format&fit=crop&q=80&w=800', TRUE)`);
    console.log('✅ Pet images seeded');

    // Volunteer availability
    await pool.execute(`INSERT INTO volunteer_availability (volunteer_id, is_available, available_from, available_until, max_rescues_per_day, service_radius_km, has_vehicle, total_rescues, rating) VALUES (3, TRUE, '08:00:00', '20:00:00', 3, 15, TRUE, 12, 4.80), (5, TRUE, '10:00:00', '18:00:00', 2, 10, FALSE, 5, 4.50)`);

    // Rescue requests
    await pool.execute(`INSERT INTO rescue_requests (reporter_id, animal_type, description, location_address, latitude, longitude, priority, status, assigned_volunteer_id) VALUES
      (4, 'Dog', 'Injured stray dog near the lake. Broken leg, needs immediate attention.', 'Lavasa Lake, Dasve Village', 18.4050, 73.5025, 'critical', 'assigned', 3),
      (4, 'Cat', 'Mother cat with kittens abandoned in a box near market.', 'Lavasa Town Center Market', 18.4035, 73.5010, 'high', 'reported', NULL),
      (2, 'Bird', 'Injured pigeon on campus. Wing damaged.', 'CHRIST University Lavasa', 18.4000, 73.5050, 'normal', 'completed', 3)`);
    console.log('✅ Rescues seeded');

    // Donations
    await pool.execute(`INSERT INTO donations (donor_id, donor_name, donor_email, amount, payment_method, payment_status, donation_type) VALUES
      (4, 'Ananya Desai', 'ananya@pawsafe.com', 5000.00, 'upi', 'completed', 'general'),
      (4, 'Ananya Desai', 'ananya@pawsafe.com', 2000.00, 'card', 'completed', 'pet_specific')`);

    console.log('\n🎉 Database seeded successfully!');
    console.log('📧 Login credentials (all accounts): Password123!');
    console.log('   Admin: admin@pawsafe.com');
    console.log('   Employee: priya@pawsafe.com');
    console.log('   Volunteer: rahul@pawsafe.com');
    console.log('   Visitor: ananya@pawsafe.com\n');
    process.exit(0);
  } catch (error) {
    console.error('❌ Seed failed:', error.message);
    process.exit(1);
  }
};

seed();

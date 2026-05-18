-- ============================================
-- SEED DATA FOR PET RESCUE PLATFORM
-- ============================================
USE pet_rescue_db;

-- ============================================
-- SEED USERS (passwords are bcrypt hash of "Password123!")
-- ============================================
INSERT INTO users (name, email, password_hash, role, phone, address, is_verified, status) VALUES
('Admin User', 'admin@petrescue.com', '$2b$10$YourHashHere', 'admin', '+91-9876543210', 'CHRIST University, Lavasa Campus, Pune', TRUE, 'active'),
('Dr. Priya Sharma', 'priya@petrescue.com', '$2b$10$YourHashHere', 'employee', '+91-9876543211', 'Pune, Maharashtra', TRUE, 'active'),
('Rahul Volunteer', 'rahul@petrescue.com', '$2b$10$YourHashHere', 'volunteer', '+91-9876543212', 'Lavasa, Pune', TRUE, 'active'),
('Ananya Visitor', 'ananya@petrescue.com', '$2b$10$YourHashHere', 'visitor', '+91-9876543213', 'Mumbai, Maharashtra', TRUE, 'active'),
('Vikram Patel', 'vikram@petrescue.com', '$2b$10$YourHashHere', 'volunteer', '+91-9876543214', 'Pune, Maharashtra', TRUE, 'active');

-- ============================================
-- SEED PETS
-- ============================================
INSERT INTO pets (name, species, breed, age_years, age_months, gender, size, color, description, temperament, vaccination_status, spayed_neutered, status, adoption_fee, shelter_location, intake_date, created_by) VALUES
('Buddy', 'dog', 'Golden Retriever', 3, 0, 'male', 'large', 'Golden', 'Buddy is a friendly and energetic Golden Retriever who loves playing fetch and going on walks. He is great with children and other dogs.', 'Friendly, Energetic, Loyal', 'complete', TRUE, 'available', 2500.00, 'Lavasa Animal Shelter', '2025-12-15', 1),
('Luna', 'cat', 'Persian', 2, 6, 'female', 'medium', 'White', 'Luna is a gentle and affectionate Persian cat who enjoys lounging in sunny spots. She is well-groomed and loves attention.', 'Calm, Affectionate, Independent', 'complete', TRUE, 'available', 1500.00, 'Lavasa Animal Shelter', '2026-01-10', 1),
('Rocky', 'dog', 'German Shepherd', 4, 0, 'male', 'large', 'Black & Tan', 'Rocky is a trained and intelligent German Shepherd. He is protective but gentle with family members. Needs an experienced owner.', 'Intelligent, Protective, Loyal', 'complete', TRUE, 'available', 3000.00, 'Pune City Shelter', '2025-11-20', 2),
('Whiskers', 'cat', 'Tabby', 1, 3, 'male', 'small', 'Orange Tabby', 'Whiskers is a playful kitten who loves chasing toys and climbing. Very curious and social with humans.', 'Playful, Curious, Social', 'partial', FALSE, 'available', 800.00, 'Lavasa Animal Shelter', '2026-02-05', 1),
('Coco', 'rabbit', 'Holland Lop', 1, 0, 'female', 'small', 'Brown & White', 'Coco is an adorable Holland Lop rabbit who is litter trained and loves being held. Perfect indoor companion.', 'Gentle, Calm, Social', 'complete', TRUE, 'available', 1200.00, 'Lavasa Animal Shelter', '2026-03-01', 2),
('Sky', 'bird', 'Budgerigar', 0, 8, 'male', 'small', 'Blue & White', 'Sky is a beautiful budgie who loves to sing and is starting to mimic words. Very active and entertaining.', 'Cheerful, Active, Vocal', 'complete', FALSE, 'available', 500.00, 'Pune City Shelter', '2026-02-20', 1),
('Daisy', 'dog', 'Labrador', 2, 0, 'female', 'large', 'Chocolate', 'Daisy is a sweet Labrador who is already house-trained. She loves swimming and is gentle with kids.', 'Sweet, Gentle, Obedient', 'complete', TRUE, 'foster', 2000.00, 'Lavasa Animal Shelter', '2025-10-15', 1),
('Simba', 'cat', 'Maine Coon', 3, 0, 'male', 'large', 'Ginger', 'Simba is a majestic Maine Coon with a friendly personality. He gets along well with other cats and dogs.', 'Friendly, Majestic, Adaptable', 'complete', TRUE, 'available', 2500.00, 'Pune City Shelter', '2026-01-25', 2);

-- ============================================
-- SEED RESCUE REQUESTS
-- ============================================
INSERT INTO rescue_requests (reporter_id, animal_type, description, location_address, latitude, longitude, priority, status, assigned_volunteer_id) VALUES
(4, 'Dog', 'Injured stray dog found near the lake. Appears to have a broken leg and is unable to walk. Needs immediate medical attention.', 'Lavasa Lake, near Dasve Village, Pune', 18.4050, 73.5025, 'critical', 'assigned', 3),
(4, 'Cat', 'Mother cat with kittens found abandoned in a cardboard box near the market area.', 'Lavasa Town Center Market, Pune', 18.4035, 73.5010, 'high', 'reported', NULL),
(2, 'Bird', 'Injured pigeon found on the campus. Wing appears damaged, unable to fly.', 'CHRIST University Lavasa Campus', 18.4000, 73.5050, 'normal', 'completed', 3);

-- ============================================
-- SEED ADOPTION APPLICATIONS
-- ============================================
INSERT INTO adoption_applications (pet_id, adopter_id, home_type, has_yard, has_other_pets, experience_level, reason_for_adoption, work_schedule, can_afford_care, status) VALUES
(1, 4, 'house', TRUE, FALSE, 'some_experience', 'I grew up with dogs and have always wanted a Golden Retriever. I have a large backyard and work from home most days.', 'Work from home, flexible schedule', TRUE, 'pending'),
(2, 4, 'apartment', FALSE, FALSE, 'first_time', 'I live alone and would love a calm companion. Luna seems perfect for my apartment lifestyle.', '9 AM - 5 PM office hours', TRUE, 'under_review');

-- ============================================
-- SEED LOST & FOUND REPORTS
-- ============================================
INSERT INTO lost_found_reports (reporter_id, report_type, pet_name, species, breed, color, distinguishing_features, last_seen_date, last_seen_location, latitude, longitude, contact_name, contact_phone, contact_email, description, status) VALUES
(4, 'lost', 'Charlie', 'Dog', 'Beagle', 'Brown, White, Black', 'Red collar with name tag, small scar on left ear', '2026-05-15', 'Near Dasve Village, Lavasa', 18.4055, 73.5030, 'Ananya Visitor', '+91-9876543213', 'ananya@petrescue.com', 'Charlie went missing during our evening walk. He is friendly but might be scared. Please contact if found.', 'active'),
(2, 'found', NULL, 'Cat', 'Domestic Shorthair', 'Grey with white patches', 'Very friendly, seems well-fed and cared for. No collar.', '2026-05-16', 'CHRIST University Campus, Lavasa', 18.4000, 73.5050, 'Dr. Priya Sharma', '+91-9876543211', 'priya@petrescue.com', 'Found this cat wandering near the campus library. Appears to be a pet that got lost.', 'active');

-- ============================================
-- SEED VOLUNTEER AVAILABILITY
-- ============================================
INSERT INTO volunteer_availability (volunteer_id, is_available, available_from, available_until, max_rescues_per_day, service_radius_km, has_vehicle, total_rescues, rating) VALUES
(3, TRUE, '08:00:00', '20:00:00', 3, 15, TRUE, 12, 4.80),
(5, TRUE, '10:00:00', '18:00:00', 2, 10, FALSE, 5, 4.50);

-- ============================================
-- SEED DONATIONS
-- ============================================
INSERT INTO donations (donor_id, donor_name, donor_email, amount, currency, payment_method, payment_status, donation_type) VALUES
(4, 'Ananya Visitor', 'ananya@petrescue.com', 5000.00, 'INR', 'upi', 'completed', 'general'),
(4, 'Ananya Visitor', 'ananya@petrescue.com', 2000.00, 'INR', 'card', 'completed', 'pet_specific');

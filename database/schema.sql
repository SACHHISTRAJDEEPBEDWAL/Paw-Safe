-- ============================================
-- PET CARE AND ANIMAL RESCUE SUPPORT PLATFORM
-- Complete Database Schema
-- Author: Sachhist Rajdeep Bedwal (Ricky)
-- ============================================

-- Create Database
CREATE DATABASE IF NOT EXISTS pet_rescue_db;
USE pet_rescue_db;

-- ============================================
-- USERS TABLE (All user types)
-- ============================================
CREATE TABLE IF NOT EXISTS users (
  id INT PRIMARY KEY AUTO_INCREMENT,
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255) UNIQUE NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  role ENUM('admin', 'employee', 'volunteer', 'visitor') NOT NULL DEFAULT 'visitor',
  phone VARCHAR(20),
  address TEXT,
  is_verified BOOLEAN DEFAULT FALSE,
  verification_token VARCHAR(255),
  reset_token VARCHAR(255),
  reset_token_expiry DATETIME,
  profile_image VARCHAR(255),
  status ENUM('active', 'inactive', 'suspended') DEFAULT 'active',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_email (email),
  INDEX idx_role (role)
);

-- ============================================
-- PETS TABLE
-- ============================================
CREATE TABLE IF NOT EXISTS pets (
  id INT PRIMARY KEY AUTO_INCREMENT,
  name VARCHAR(255) NOT NULL,
  species ENUM('dog', 'cat', 'bird', 'rabbit', 'other') NOT NULL,
  breed VARCHAR(255),
  age_years INT,
  age_months INT,
  gender ENUM('male', 'female', 'unknown') NOT NULL,
  size ENUM('small', 'medium', 'large') NOT NULL,
  color VARCHAR(255),
  description TEXT,
  temperament VARCHAR(255),
  special_needs TEXT,
  vaccination_status ENUM('complete', 'partial', 'none', 'unknown') DEFAULT 'unknown',
  spayed_neutered BOOLEAN DEFAULT FALSE,
  status ENUM('available', 'adopted', 'foster', 'medical_care', 'deceased') DEFAULT 'available',
  adoption_fee DECIMAL(10, 2) DEFAULT 0.00,
  shelter_location VARCHAR(255),
  intake_date DATE,
  created_by INT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (created_by) REFERENCES users(id) ON DELETE SET NULL,
  INDEX idx_species (species),
  INDEX idx_status (status)
);

-- ============================================
-- PET IMAGES TABLE
-- ============================================
CREATE TABLE IF NOT EXISTS pet_images (
  id INT PRIMARY KEY AUTO_INCREMENT,
  pet_id INT NOT NULL,
  image_url VARCHAR(255) NOT NULL,
  is_primary BOOLEAN DEFAULT FALSE,
  uploaded_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (pet_id) REFERENCES pets(id) ON DELETE CASCADE
);

-- ============================================
-- RESCUE REQUESTS TABLE
-- ============================================
CREATE TABLE IF NOT EXISTS rescue_requests (
  id INT PRIMARY KEY AUTO_INCREMENT,
  reporter_id INT,
  animal_type VARCHAR(255),
  description TEXT NOT NULL,
  location_address TEXT NOT NULL,
  latitude DECIMAL(10, 8),
  longitude DECIMAL(11, 8),
  priority ENUM('low', 'normal', 'high', 'critical') DEFAULT 'normal',
  status ENUM('reported', 'assigned', 'on_route', 'rescued', 'completed', 'cancelled') DEFAULT 'reported',
  assigned_volunteer_id INT,
  rescue_notes TEXT,
  rescue_images TEXT,
  assigned_at TIMESTAMP NULL,
  rescued_at TIMESTAMP NULL,
  completed_at TIMESTAMP NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (reporter_id) REFERENCES users(id) ON DELETE SET NULL,
  FOREIGN KEY (assigned_volunteer_id) REFERENCES users(id) ON DELETE SET NULL,
  INDEX idx_status (status),
  INDEX idx_priority (priority)
);

-- ============================================
-- ADOPTION APPLICATIONS TABLE
-- ============================================
CREATE TABLE IF NOT EXISTS adoption_applications (
  id INT PRIMARY KEY AUTO_INCREMENT,
  pet_id INT NOT NULL,
  adopter_id INT NOT NULL,
  home_type ENUM('house', 'apartment', 'farm', 'other') NOT NULL,
  has_yard BOOLEAN DEFAULT FALSE,
  has_other_pets BOOLEAN DEFAULT FALSE,
  other_pets_description TEXT,
  experience_level ENUM('first_time', 'some_experience', 'very_experienced') NOT NULL,
  reason_for_adoption TEXT NOT NULL,
  work_schedule VARCHAR(255),
  can_afford_care BOOLEAN DEFAULT TRUE,
  reference_info TEXT,
  status ENUM('pending', 'under_review', 'approved', 'rejected', 'withdrawn') DEFAULT 'pending',
  reviewed_by INT,
  review_notes TEXT,
  reviewed_at TIMESTAMP NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (pet_id) REFERENCES pets(id) ON DELETE CASCADE,
  FOREIGN KEY (adopter_id) REFERENCES users(id) ON DELETE CASCADE,
  FOREIGN KEY (reviewed_by) REFERENCES users(id) ON DELETE SET NULL,
  INDEX idx_status (status)
);

-- ============================================
-- LOST & FOUND REPORTS TABLE
-- ============================================
CREATE TABLE IF NOT EXISTS lost_found_reports (
  id INT PRIMARY KEY AUTO_INCREMENT,
  reporter_id INT,
  report_type ENUM('lost', 'found') NOT NULL,
  pet_name VARCHAR(255),
  species VARCHAR(255) NOT NULL,
  breed VARCHAR(255),
  color VARCHAR(255),
  distinguishing_features TEXT,
  last_seen_date DATE,
  last_seen_location TEXT NOT NULL,
  latitude DECIMAL(10, 8),
  longitude DECIMAL(11, 8),
  contact_name VARCHAR(255) NOT NULL,
  contact_phone VARCHAR(20) NOT NULL,
  contact_email VARCHAR(255),
  description TEXT,
  image_url VARCHAR(255),
  status ENUM('active', 'reunited', 'closed') DEFAULT 'active',
  matched_report_id INT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (reporter_id) REFERENCES users(id) ON DELETE SET NULL,
  FOREIGN KEY (matched_report_id) REFERENCES lost_found_reports(id) ON DELETE SET NULL,
  INDEX idx_type (report_type),
  INDEX idx_status (status)
);

-- ============================================
-- MEDICAL RECORDS TABLE
-- ============================================
CREATE TABLE IF NOT EXISTS medical_records (
  id INT PRIMARY KEY AUTO_INCREMENT,
  pet_id INT NOT NULL,
  record_date DATE NOT NULL,
  record_type ENUM('vaccination', 'checkup', 'treatment', 'surgery', 'emergency') NOT NULL,
  vet_name VARCHAR(255),
  diagnosis TEXT,
  treatment TEXT,
  medications TEXT,
  next_appointment DATE,
  cost DECIMAL(10, 2),
  notes TEXT,
  documents TEXT,
  created_by INT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (pet_id) REFERENCES pets(id) ON DELETE CASCADE,
  FOREIGN KEY (created_by) REFERENCES users(id) ON DELETE SET NULL
);

-- ============================================
-- VOLUNTEER AVAILABILITY TABLE
-- ============================================
CREATE TABLE IF NOT EXISTS volunteer_availability (
  id INT PRIMARY KEY AUTO_INCREMENT,
  volunteer_id INT NOT NULL,
  is_available BOOLEAN DEFAULT TRUE,
  available_from TIME,
  available_until TIME,
  max_rescues_per_day INT DEFAULT 3,
  service_radius_km INT DEFAULT 10,
  has_vehicle BOOLEAN DEFAULT FALSE,
  certifications TEXT,
  total_rescues INT DEFAULT 0,
  rating DECIMAL(3, 2) DEFAULT 0.00,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (volunteer_id) REFERENCES users(id) ON DELETE CASCADE,
  UNIQUE KEY unique_volunteer (volunteer_id)
);

-- ============================================
-- DONATIONS TABLE
-- ============================================
CREATE TABLE IF NOT EXISTS donations (
  id INT PRIMARY KEY AUTO_INCREMENT,
  donor_id INT,
  donor_name VARCHAR(255) NOT NULL,
  donor_email VARCHAR(255),
  donor_phone VARCHAR(20),
  amount DECIMAL(10, 2) NOT NULL,
  currency VARCHAR(3) DEFAULT 'INR',
  payment_method ENUM('razorpay', 'card', 'upi', 'netbanking', 'wallet') NOT NULL,
  payment_id VARCHAR(255),
  payment_status ENUM('pending', 'completed', 'failed', 'refunded') DEFAULT 'pending',
  donation_type ENUM('general', 'pet_specific', 'rescue_specific', 'medical') DEFAULT 'general',
  related_pet_id INT,
  related_rescue_id INT,
  is_recurring BOOLEAN DEFAULT FALSE,
  recurring_frequency ENUM('monthly', 'quarterly', 'yearly'),
  notes TEXT,
  receipt_url VARCHAR(255),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (donor_id) REFERENCES users(id) ON DELETE SET NULL,
  FOREIGN KEY (related_pet_id) REFERENCES pets(id) ON DELETE SET NULL,
  FOREIGN KEY (related_rescue_id) REFERENCES rescue_requests(id) ON DELETE SET NULL
);

-- ============================================
-- NOTIFICATIONS TABLE
-- ============================================
CREATE TABLE IF NOT EXISTS notifications (
  id INT PRIMARY KEY AUTO_INCREMENT,
  user_id INT NOT NULL,
  title VARCHAR(255) NOT NULL,
  message TEXT NOT NULL,
  type ENUM('rescue', 'adoption', 'donation', 'system', 'alert') NOT NULL,
  is_read BOOLEAN DEFAULT FALSE,
  related_entity_type VARCHAR(50),
  related_entity_id INT,
  action_url VARCHAR(255),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  INDEX idx_user_read (user_id, is_read)
);

-- ============================================
-- ACTIVITY LOGS TABLE
-- ============================================
CREATE TABLE IF NOT EXISTS activity_logs (
  id INT PRIMARY KEY AUTO_INCREMENT,
  user_id INT,
  action VARCHAR(255) NOT NULL,
  entity_type VARCHAR(50),
  entity_id INT,
  details TEXT,
  ip_address VARCHAR(45),
  user_agent TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL,
  INDEX idx_user_action (user_id, action),
  INDEX idx_created (created_at)
);

-- ========================================
-- USER CONTENT SUBMISSIONS (community tips and stories, reviewed by admin)
-- Same table migrate-content.js adds to older databases
-- ========================================
CREATE TABLE IF NOT EXISTS user_content_submissions (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT,
  topic VARCHAR(50) NOT NULL,
  title VARCHAR(255) NOT NULL,
  body TEXT NOT NULL,
  status ENUM('pending', 'approved', 'rejected') DEFAULT 'pending',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL
);

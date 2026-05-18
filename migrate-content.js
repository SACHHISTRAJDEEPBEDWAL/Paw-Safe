const { pool } = require('./backend/config/database');

async function migrate() {
  try {
    console.log('Creating user_content_submissions table...');
    await pool.execute(`
      CREATE TABLE IF NOT EXISTS user_content_submissions (
        id INT AUTO_INCREMENT PRIMARY KEY,
        user_id INT,
        topic VARCHAR(50) NOT NULL,
        title VARCHAR(255) NOT NULL,
        body TEXT NOT NULL,
        status ENUM('pending', 'approved', 'rejected') DEFAULT 'pending',
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL
      )
    `);
    console.log('Table created successfully!');
    process.exit(0);
  } catch (error) {
    console.error('Migration failed:', error);
    process.exit(1);
  }
}

migrate();

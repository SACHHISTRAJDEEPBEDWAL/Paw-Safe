// ========================================
// AUTOMATED DATABASE INITIALIZATION UTILITY
// Reads schema.sql, executes it, and triggers seeding
// Run: node utils/initDatabase.js
// ========================================
const fs = require('fs');
const path = require('path');
const mysql = require('mysql2/promise');
require('dotenv').config();

const init = async () => {
  try {
    console.log('🔄 Connecting to MySQL server...');
    const connection = await mysql.createConnection({
      host: process.env.DB_HOST || 'localhost',
      user: process.env.DB_USER || 'root',
      password: process.env.DB_PASSWORD || '',
      port: process.env.DB_PORT || 3306,
      multipleStatements: true
    });

    console.log('📖 Reading schema.sql...');
    const schemaPath = path.join(__dirname, '../../database/schema.sql');
    if (!fs.existsSync(schemaPath)) {
      throw new Error(`schema.sql not found at path: ${schemaPath}`);
    }
    const schemaSql = fs.readFileSync(schemaPath, 'utf8');

    console.log('⚡ Executing schema.sql to initialize database and tables...');
    await connection.query(schemaSql);
    console.log('✅ Database and tables created successfully!');
    await connection.end();

    // Trigger the seeder
    console.log('🌱 Launching seeder...');
    require('./seedDatabase');
  } catch (error) {
    console.error('❌ Database initialization failed:', error.message);
    process.exit(1);
  }
};

init();

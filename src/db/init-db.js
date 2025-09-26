const { Pool } = require('pg');
const fs = require('fs');
const path = require('path');

// Database configuration
const dbConfig = {
  user: process.env.DB_USER || 'doadmin',
  password: process.env.DB_PASSWORD,
  host: process.env.DB_HOST || 'localhost',
  port: parseInt(process.env.DB_PORT || '5432'),
  database: process.env.DB_NAME || 'scoutleadz',
  ssl: { rejectUnauthorized: false },
};

async function initializeDatabase() {
  const pool = new Pool(dbConfig);
  
  try {
    // Read the schema SQL file
    const schemaPath = path.join(process.cwd(), 'src', 'db', 'schema.sql');
    const schemaSql = fs.readFileSync(schemaPath, 'utf8');
    
    console.log('Connecting to database...');
    console.log(`Host: ${dbConfig.host}, Database: ${dbConfig.database}`);
    
    // Connect to the database
    const client = await pool.connect();
    console.log('Connected to database. Executing schema...');
    
    // Execute the schema SQL
    await client.query(schemaSql);
    console.log('Database schema initialized successfully!');
    
    // Release the client
    client.release();
  } catch (error) {
    console.error('Error initializing database:', error);
  } finally {
    // Close the pool
    await pool.end();
  }
}

// Run the initialization function
initializeDatabase()
  .then(() => console.log('Database initialization complete.'))
  .catch((error) => console.error('Failed to initialize database:', error)); 
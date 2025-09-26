import { Pool } from 'pg';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Load environment variables
dotenv.config({ path: path.join(__dirname, '..', '..', '.env.local') });

// Database configuration using DATABASE_URL
const dbConfig = {
  connectionString: process.env.DATABASE_URL,
};

async function initializeDatabase() {
  const pool = new Pool(dbConfig);
  
  try {
    // Read the schema SQL file
    const schemaPath = path.join(__dirname, 'schema.sql');
    const schemaSql = fs.readFileSync(schemaPath, 'utf8');
    
    console.log('Connecting to database using DATABASE_URL...');
    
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
if (require.main === module) {
  initializeDatabase()
    .then(() => console.log('Database initialization complete.'))
    .catch((error) => console.error('Failed to initialize database:', error));
}

export default initializeDatabase; 
import { Pool } from 'pg';
import 'server-only';

// Load environment variables
let dbConfig;

if (process.env.DATABASE_URL) {
  // Parse DATABASE_URL for Neon/PostgreSQL
  const url = new URL(process.env.DATABASE_URL);
  dbConfig = {
    user: url.username,
    password: url.password,
    host: url.hostname,
    port: parseInt(url.port) || 5432,
    database: url.pathname.slice(1), // Remove leading slash
    ssl: url.searchParams.get('sslmode') === 'require' ? { rejectUnauthorized: false } : false,
  };
} else {
  // Fallback to individual env variables
  dbConfig = {
    user: process.env.DB_USER || 'doadmin',
    password: process.env.DB_PASSWORD,
    host: process.env.DB_HOST || 'localhost',
    port: parseInt(process.env.DB_PORT || '5432'),
    database: process.env.DB_NAME || 'scoutleadz',
    ssl: { rejectUnauthorized: false },
  };
}

// Create a new pool instance with the config
const pool = new Pool(dbConfig);

// Function to query the database
export async function query(text: string, params?: any[]) {
  const start = Date.now();
  
  try {
    const result = await pool.query(text, params);
    const duration = Date.now() - start;
    
    console.log('Executed query', { text, duration, rows: result.rowCount });
    return result;
  } catch (error) {
    console.error('Error executing query', { text, error });
    throw error;
  }
}

// Function to get a client from the pool
export async function getClient() {
  const client = await pool.connect();
  
  const release = client.release;
  // Override the release method to keep track of when it's released
  client.release = () => {
    console.log('Client released to pool');
    return release.apply(client);
  };
  
  return client;
}

// Test connection on startup
pool.query('SELECT NOW()')
  .then(() => console.log('Database connection established successfully'))
  .catch(err => console.error('Database connection error:', err));

export default { query, getClient, pool }; 
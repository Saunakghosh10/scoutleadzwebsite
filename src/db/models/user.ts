import { Pool } from 'pg';
import bcrypt from 'bcryptjs';
import 'server-only';

// Database connection config
const dbConfig = {
  user: process.env.DB_USER || 'doadmin',
  password: process.env.DB_PASSWORD,
  host: process.env.DB_HOST || 'localhost',
  port: parseInt(process.env.DB_PORT || '5432'),
  database: process.env.DB_NAME || 'scoutleadz',
  ssl: { rejectUnauthorized: false }
};

// Singleton pool instance
let pool: Pool;

// Get pool connection
function getPool(): Pool {
  if (!pool) {
    pool = new Pool(dbConfig);
  }
  return pool;
}

// User interface matching the combined database schema (without password)
export interface User {
  id?: string;
  number?: string;        // Phone number stored as text
  name?: string;          // Original web identifier
  first_name?: string;    // Bot field
  last_name?: string;     // Bot field
  email: string;          // Original web field
  phone_number?: string;  // Deprecated - use number instead
  company_name?: string;  // Bot field
  website?: string;       // Bot field
  user_type?: string;
  designation?: string;
  
  // AI fields from bot
  offerings?: string;
  ai_extracted_offerings?: string;
  off_ai_summary?: string;
  requirement_description?: string;
  ai_extracted_requirements?: string;
  req_ai_summary?: string;
  industry?: string;
  budget?: string;
  
  // User state fields
  current_field?: string;
  current_state?: string;
  flow_type?: string;
  
  // Recommendation fields
  recommendation_count?: number;
  recommended_vendors?: string;
  
  // Payment fields
  amount_paid?: string;
  payment_id?: string;
  
  // Social profiles
  linkedin?: string;
  calendly?: string;
  
  // System fields
  referral_code?: string;
  created_at?: Date;
  updated_at?: Date;
}

/**
 * Find a user by email
 */
export async function findUserByEmail(email: string): Promise<User | null> {
  const pool = getPool();
  try {
    const result = await pool.query(
      'SELECT * FROM users WHERE email = $1',
      [email]
    );
    
    if (result.rows.length === 0) {
      return null;
    }
    
    return result.rows[0];
  } catch (error) {
    console.error('Error finding user by email:', error);
    throw error;
  }
}

/**
 * Find a user by ID
 */
export async function findUserById(id: string): Promise<User | null> {
  const pool = getPool();
  try {
    const result = await pool.query(
      'SELECT * FROM users WHERE id = $1',
      [id]
    );
    
    if (result.rows.length === 0) {
      return null;
    }
    
    return result.rows[0];
  } catch (error) {
    console.error('Error finding user by id:', error);
    throw error;
  }
}

/**
 * Create a new user
 */
export async function createUser(user: User) {
  try {
    // Log the user creation attempt with more details for debugging
    console.log("Creating user with data:", {
      email: user.email,
      number: user.number,
      company_name: user.company_name,
      offerings: user.offerings,
      industry: user.industry,
      budget: user.budget,
      requirement_description: user.requirement_description,
      flow_type: user.flow_type
    });

    // Simplified query to include only columns we know exist in the production database
    const query = `
      INSERT INTO users (
        email,
        number,
        first_name,
        last_name,
        linkedin,
        company_name,
        website,
        flow_type,
        offerings,
        requirement_description,
        budget,
        industry,
        created_at,
        updated_at
      ) VALUES (
        $1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, NOW(), NOW()
      ) RETURNING *
    `;

    const values = [
      user.email,
      user.number, // Phone number stored as text in 'number' field
      user.first_name,
      user.last_name,
      user.linkedin,
      user.company_name,
      user.website,
      user.flow_type || 'vendor', // Default to vendor if not specified
      user.offerings,
      user.requirement_description,
      user.budget,
      user.industry
    ];

    const pool = getPool();
    const result = await pool.query(query, values);
    return result.rows[0];
  } catch (error) {
    console.error('Error creating user:', error);
    throw error;
  }
}

/**
 * Verify password for a user
 */
// export async function verifyUserPassword(email: string, password: string): Promise<User | null> {
//   const user = await findUserByEmail(email);
  
//   if (!user || !user.password_hash) {
//     return null;
//   }
  
//   const isValid = await bcrypt.compare(password, user.password_hash);
  
//   if (!isValid) {
//     return null;
//   }
  
//   return user;
// }

/**
 * Update user information
 */
export async function updateUser(id: string, updates: Partial<User>): Promise<User | null> {
  const pool = getPool();
  
  // Don't allow updating certain fields
  delete updates.id;
  delete updates.referral_code;
  delete updates.created_at;
  
  // Build query dynamically based on provided updates
  const updateFields = Object.keys(updates)
    .map((key, index) => `${key} = $${index + 2}`)
    .join(', ');
  
  if (!updateFields) {
    return findUserById(id); // Nothing to update
  }
  
  const updateValues = Object.values(updates);
  
  try {
    const result = await pool.query(
      `UPDATE users 
       SET ${updateFields}, updated_at = NOW() 
       WHERE id = $1 
       RETURNING *`,
      [id, ...updateValues]
    );
    
    if (result.rows.length === 0) {
      return null;
    }
    
    return result.rows[0];
  } catch (error) {
    console.error('Error updating user:', error);
    throw error;
  }
} 
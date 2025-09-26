import { query } from '@/lib/db';
import 'server-only';

// User type definition
export interface User {
  id?: number;
  name?: string;
  email: string;
  number?: string;
  user_type?: 'client' | 'vendor';
  company_name?: string;
  website?: string;
  offerings?: string;
  created_at?: Date;
  updated_at?: Date;
}

// Function to create a new user
export async function createUser(user: User) {
  try {
    // Get all fields that have values
    const fields = Object.entries(user)
      .filter(([key, value]) => 
        value !== undefined && 
        key !== 'id' && 
        key !== 'created_at' && 
        key !== 'updated_at'
      )
      .map(([key]) => key);
    
    const values = fields.map(field => user[field as keyof User]);
    const placeholders = fields.map((_, index) => `$${index + 1}`);
    
    const result = await query(
      `INSERT INTO users (${fields.join(', ')}) 
       VALUES (${placeholders.join(', ')}) 
       RETURNING *`,
      values
    );
    
    return result.rows[0];
  } catch (error) {
    console.error('Error creating user:', error);
    throw error;
  }
}

// Function to get a user by email
export async function getUserByEmail(email: string) {
  try {
    const result = await query(
      'SELECT * FROM users WHERE email = $1',
      [email]
    );
    
    return result.rows[0];
  } catch (error) {
    console.error('Error getting user by email:', error);
    throw error;
  }
}

// Function to get a user by phone number
export async function getUserByPhoneNumber(phoneNumber: string) {
  try {
    const result = await query(
      'SELECT * FROM users WHERE number = $1',
      [phoneNumber]
    );
    
    return result.rows[0];
  } catch (error) {
    console.error('Error getting user by phone number:', error);
    throw error;
  }
}

// Function to update a user
export async function updateUser(id: number, updates: Partial<User>) {
  const updateFields = Object.keys(updates)
    .filter(key => key !== 'id' && key !== 'created_at')
    .map((key, index) => `${key} = $${index + 2}`);
  
  const values = Object.values(updates).filter(
    (_, index) => Object.keys(updates)[index] !== 'id' && Object.keys(updates)[index] !== 'created_at'
  );
  
  if (updateFields.length === 0) {
    return null;
  }
  
  try {
    const result = await query(
      `UPDATE users SET ${updateFields.join(', ')}, updated_at = NOW() 
       WHERE id = $1
       RETURNING id, name, email, number, user_type, created_at, updated_at`,
      [id, ...values]
    );
    
    return result.rows[0];
  } catch (error) {
    console.error('Error updating user:', error);
    throw error;
  }
}

// Export the user functions
export default {
  createUser,
  getUserByEmail,
  getUserByPhoneNumber,
  updateUser
}; 
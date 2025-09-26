import { NextResponse } from 'next/server';
import { createUser, findUserByEmail } from '@/db/models/user';

export async function POST(req: Request) {
  try {
    // Parse request body
    const body = await req.json();
    const { 
      name, 
      email, 
      phoneNumber, 
      userType, // This will be mapped to flow_type
      flow_type, 
      first_name: reqFirstName, 
      last_name: reqLastName, 
      linkedin,
      company_name,
      website,
      offerings,
      requirement_description,
      budget,
      industry,
    } = body;
    
    // Debug log for registration data
    console.log('Registration data:', { email, phoneNumber, linkedin, company_name, website });
    
    // Validate required fields
    if (!email) {
      return NextResponse.json(
        { error: 'Email is required' },
        { status: 400 }
      );
    }
    
    // Check if user already exists
    const existingUser = await findUserByEmail(email);
    if (existingUser) {
      return NextResponse.json(
        { error: 'User with this email already exists' },
        { status: 409 }
      );
    }
    
    // Use provided first/last name if available, otherwise split from full name
    let firstName = reqFirstName || name;
    let lastName = reqLastName || '';
    if (!reqFirstName && name && name.includes(' ')) {
      const nameParts = name.split(' ');
      firstName = nameParts[0];
      lastName = nameParts.slice(1).join(' ');
    }
    
    // Use the phone number directly to maintain international format (e.g. +91XXXXXXXXXX)
    // Store in the 'number' field which is of type character varying in the database
    const formattedPhone = phoneNumber || null;
    
    // Create user in database with fields for both systems
    // Use userType as flow_type if flow_type is not provided
    const actualFlowType = flow_type || userType || 'vendor';
    
    const user = await createUser({
      email,
      number: formattedPhone, // This is stored as "number" in the database
      flow_type: actualFlowType, // Use flow_type field instead of user_type
      first_name: firstName,
      last_name: lastName,
      linkedin,
      company_name,
      website,
      offerings,
      requirement_description,
      budget,
      industry,
    });
    
    // Return success without sensitive data
    return NextResponse.json({
      id: user.id,
      first_name: user.first_name,
      last_name: user.last_name,
      email: user.email,
      phoneNumber: user.number, // Return the phone number from the 'number' field
      flow_type: user.flow_type,
      referralCode: user.referral_code,
      linkedin: user.linkedin,
      company_name: user.company_name,
      website: user.website,
      offerings: user.offerings
    });
    
  } catch (error) {
    console.error('Registration error:', error);
    return NextResponse.json(
      { error: 'Registration failed' },
      { status: 500 }
    );
  }
} 
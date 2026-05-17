import { NextRequest } from 'next/server';
import bcrypt from 'bcryptjs';
import { connectDB } from '@/lib/mongodb';
import { User } from '@/lib/models';
import { badRequestResponse, successResponse, errorResponse } from '@/lib/api-utils';

export async function POST(req: NextRequest) {
  try {
    await connectDB();

    const { name, email, phone, address, role, adminLevel, parentId, photo } = await req.json();

    // Validation
    if (!name || !email || !phone || !address) {
      return badRequestResponse('Missing required fields');
    }

    // Check if user already exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return badRequestResponse('User with this email already exists');
    }

    // Default password - user should change this after first login
    const defaultPassword = 'Admin@123';
    const hashedPassword = await bcrypt.hash(defaultPassword, 10);

    const newUser = new User({
      name,
      email,
      phone,
      address,
      role: role || 'admin',
      adminLevel: adminLevel || 'union',
      parentId: parentId || null,
      photo: photo || null,
      password: hashedPassword,
      status: 'active',
    });

    await newUser.save();

    return successResponse(
      {
        id: newUser._id,
        name: newUser.name,
        email: newUser.email,
        role: newUser.role,
        adminLevel: newUser.adminLevel,
        message: 'Admin created successfully. Default password: Admin@123',
      },
      'User registered successfully'
    );
  } catch (error: any) {
    console.error('Register error:', error);
    return errorResponse(error.message || 'Failed to register user');
  }
}

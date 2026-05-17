import { getServerSession } from 'next-auth';
import { authOptions } from './auth';
import { NextResponse } from 'next/server';
import { connectDB } from './mongodb';
import { User, Location } from './models';
import mongoose from 'mongoose';

export async function getAuthSession() {
  return await getServerSession(authOptions);
}

export function unauthorizedResponse(message: string = 'Unauthorized') {
  return NextResponse.json({ error: message }, { status: 401 });
}

export function forbiddenResponse(message: string = 'Forbidden') {
  return NextResponse.json({ error: message }, { status: 403 });
}

export function badRequestResponse(message: string = 'Bad request') {
  return NextResponse.json({ error: message }, { status: 400 });
}

export function errorResponse(message: string = 'Internal server error', status: number = 500) {
  return NextResponse.json({ error: message }, { status });
}

export function successResponse(data: any, message?: string) {
  return NextResponse.json({
    success: true,
    data,
    ...(message && { message }),
  });
}

// Check if user has admin role
export async function requireAdmin() {
  const session = await getAuthSession();
  if (!session?.user?.role || session.user.role !== 'admin') {
    return null;
  }
  return session;
}

// Get hierarchical access filter
export async function getAccessFilter(userId: string) {
  await connectDB();
  const user = await User.findById(userId);

  if (!user) {
    return null;
  }

  if (user.role === 'user') {
    // View-only users can see all
    return {};
  }

  // Admins can only see their hierarchy
  if (user.adminLevel === 'district') {
    return {
      parentId: null, // District level
      adminId: user._id,
    };
  } else if (user.adminLevel === 'upazila') {
    // Get parent district
    return {
      $or: [
        { _id: user.parentId }, // Show parent
        { parentId: user._id }, // Show children
      ],
    };
  } else if (user.adminLevel === 'union') {
    // Show only union
    return {
      _id: user._id,
    };
  }

  return {};
}

// Get contact access filter for hierarchical data
export async function getContactAccessFilter(userId: string) {
  await connectDB();
  const user = await User.findById(userId);

  if (!user) {
    return null;
  }

  if (user.role === 'user') {
    // View-only users can see all contacts
    return {};
  }

  // Admins see contacts in their hierarchy
  if (user.adminLevel === 'district') {
    // Get all union IDs under this district
    const unions = await Location.find({
      type: 'union',
      parentId: { $exists: true },
      // All unions under this district
    });
    const unionIds = unions.map((u) => u._id);
    return { unionId: { $in: unionIds } };
  } else if (user.adminLevel === 'upazila') {
    // Get all union IDs under this upazila
    const unions = await Location.find({
      type: 'union',
      parentId: user._id,
    });
    const unionIds = unions.map((u) => u._id);
    return { unionId: { $in: unionIds } };
  } else if (user.adminLevel === 'union') {
    // Show only contacts in this union
    return { unionId: user._id };
  }

  return {};
}

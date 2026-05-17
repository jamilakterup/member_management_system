import { NextRequest } from 'next/server';
import { connectDB } from '@/lib/mongodb';
import { Location } from '@/lib/models';
import {
  getAuthSession,
  unauthorizedResponse,
  successResponse,
  errorResponse,
  getAccessFilter,
} from '@/lib/api-utils';

export async function GET(req: NextRequest) {
  try {
    const session = await getAuthSession();
    if (!session?.user?.id) {
      return unauthorizedResponse();
    }

    await connectDB();

    const locations = await Location.find({})
      .populate('adminId')
      .populate('parentId')
      .sort({ type: 1, createdAt: -1 });

    return successResponse(locations);
  } catch (error: any) {
    console.error('Get locations error:', error);
    return errorResponse(error.message || 'Failed to fetch locations');
  }
}

export async function POST(req: NextRequest) {
  try {
    const session = await getAuthSession();
    if (!session?.user?.id) {
      return unauthorizedResponse();
    }

    await connectDB();

    const { name, type, parentId } = await req.json();

    if (!name || !type) {
      return errorResponse('Name and type are required', 400);
    }

    const newLocation = new Location({
      name,
      type,
      parentId: parentId || null,
      adminId: session.user.id,
    });

    await newLocation.save();
    await newLocation.populate(['adminId', 'parentId']);

    return successResponse(newLocation, 'Location created successfully');
  } catch (error: any) {
    console.error('Create location error:', error);
    return errorResponse(error.message || 'Failed to create location');
  }
}

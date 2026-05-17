import { NextRequest } from 'next/server';
import { connectDB } from '@/lib/mongodb';
import { Notification } from '@/lib/models';
import {
  getAuthSession,
  unauthorizedResponse,
  successResponse,
  errorResponse,
} from '@/lib/api-utils';

export async function GET(req: NextRequest) {
  try {
    const session = await getAuthSession();
    if (!session?.user?.id) {
      return unauthorizedResponse();
    }

    await connectDB();

    const notifications = await Notification.find({
      userId: session.user.id,
    })
      .populate('taskId')
      .sort({ createdAt: -1 });

    return successResponse(notifications);
  } catch (error: any) {
    console.error('Get notifications error:', error);
    return errorResponse(error.message || 'Failed to fetch notifications');
  }
}

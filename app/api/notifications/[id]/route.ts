import { NextRequest } from 'next/server';
import { connectDB } from '@/lib/mongodb';
import { Notification } from '@/lib/models';
import {
  getAuthSession,
  unauthorizedResponse,
  successResponse,
  errorResponse,
} from '@/lib/api-utils';

export async function PATCH(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const session = await getAuthSession();
    if (!session?.user?.id) {
      return unauthorizedResponse();
    }

    await connectDB();
    const { id } = await params;

    const { read } = await req.json();

    const notification = await Notification.findByIdAndUpdate(
      id,
      { read: read !== undefined ? read : true },
      { new: true }
    ).populate('taskId');

    if (!notification) {
      return errorResponse('Notification not found', 404);
    }

    return successResponse(notification, 'Notification updated');
  } catch (error: any) {
    console.error('Update notification error:', error);
    return errorResponse(error.message || 'Failed to update notification');
  }
}

export async function DELETE(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const session = await getAuthSession();
    if (!session?.user?.id) {
      return unauthorizedResponse();
    }

    await connectDB();
    const { id } = await params;

    const notification = await Notification.findByIdAndDelete(id);
    if (!notification) {
      return errorResponse('Notification not found', 404);
    }

    return successResponse({ message: 'Notification deleted' });
  } catch (error: any) {
    console.error('Delete notification error:', error);
    return errorResponse(error.message || 'Failed to delete notification');
  }
}

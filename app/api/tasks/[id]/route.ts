import { NextRequest } from 'next/server';
import { connectDB } from '@/lib/mongodb';
import { Task, Notification } from '@/lib/models';
import {
  getAuthSession,
  unauthorizedResponse,
  successResponse,
  errorResponse,
} from '@/lib/api-utils';

export async function GET(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const session = await getAuthSession();
    if (!session?.user?.id) {
      return unauthorizedResponse();
    }

    await connectDB();
    const { id } = await params;

    const task = await Task.findById(id)
      .populate('assignedTo')
      .populate('createdBy')
      .populate('followUpHistory.createdBy');

    if (!task) {
      return errorResponse('Task not found', 404);
    }

    return successResponse(task);
  } catch (error: any) {
    console.error('Get task error:', error);
    return errorResponse(error.message || 'Failed to fetch task');
  }
}

export async function PATCH(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const session = await getAuthSession();
    if (!session?.user?.id) {
      return unauthorizedResponse();
    }

    await connectDB();
    const { id } = await params;

    const { title, description, status, nextFollowUpDate, dueDate } = await req.json();

    const task = await Task.findByIdAndUpdate(
      id,
      {
        ...(title && { title }),
        ...(description !== undefined && { description }),
        ...(status && { status }),
        ...(nextFollowUpDate && { nextFollowUpDate: new Date(nextFollowUpDate) }),
        ...(dueDate && { dueDate: new Date(dueDate) }),
      },
      { new: true }
    )
      .populate('assignedTo')
      .populate('createdBy')
      .populate('followUpHistory.createdBy');

    if (!task) {
      return errorResponse('Task not found', 404);
    }

    return successResponse(task, 'Task updated successfully');
  } catch (error: any) {
    console.error('Update task error:', error);
    return errorResponse(error.message || 'Failed to update task');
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

    const task = await Task.findByIdAndDelete(id);
    if (!task) {
      return errorResponse('Task not found', 404);
    }

    // Also delete related notifications
    await Notification.deleteMany({ taskId: id });

    return successResponse({ message: 'Task deleted successfully' });
  } catch (error: any) {
    console.error('Delete task error:', error);
    return errorResponse(error.message || 'Failed to delete task');
  }
}

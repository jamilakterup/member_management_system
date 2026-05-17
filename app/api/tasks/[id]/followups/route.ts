import { NextRequest } from 'next/server';
import { connectDB } from '@/lib/mongodb';
import { Task } from '@/lib/models';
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

    const task = await Task.findById(id).populate('followUpHistory.createdBy');
    if (!task) {
      return errorResponse('Task not found', 404);
    }

    return successResponse(task.followUpHistory);
  } catch (error: any) {
    console.error('Get followups error:', error);
    return errorResponse(error.message || 'Failed to fetch follow-ups');
  }
}

export async function POST(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const session = await getAuthSession();
    if (!session?.user?.id) {
      return unauthorizedResponse();
    }

    await connectDB();
    const { id } = await params;

    const { notes, date } = await req.json();

    if (!notes) {
      return errorResponse('Notes are required', 400);
    }

    const task = await Task.findById(id);
    if (!task) {
      return errorResponse('Task not found', 404);
    }

    task.followUpHistory.push({
      date: date ? new Date(date) : new Date(),
      notes,
      createdBy: session.user.id,
    });

    await task.save();
    await task.populate('followUpHistory.createdBy');

    return successResponse(task, 'Follow-up added successfully');
  } catch (error: any) {
    console.error('Add followup error:', error);
    return errorResponse(error.message || 'Failed to add follow-up');
  }
}

import { NextRequest } from 'next/server';
import { connectDB } from '@/lib/mongodb';
import { Task } from '@/lib/models';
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

    const tasks = await Task.find({})
      .populate('assignedTo')
      .populate('createdBy')
      .populate('followUpHistory.createdBy')
      .sort({ createdAt: -1 });

    return successResponse(tasks);
  } catch (error: any) {
    console.error('Get tasks error:', error);
    return errorResponse(error.message || 'Failed to fetch tasks');
  }
}

export async function POST(req: NextRequest) {
  try {
    const session = await getAuthSession();
    if (!session?.user?.id) {
      return unauthorizedResponse();
    }

    await connectDB();

    const { title, description, assignedTo, dueDate, nextFollowUpDate } = await req.json();

    if (!title || !assignedTo || !dueDate) {
      return errorResponse('Missing required fields', 400);
    }

    const newTask = new Task({
      title,
      description: description || '',
      assignedTo,
      createdBy: session.user.id,
      dueDate: new Date(dueDate),
      nextFollowUpDate: nextFollowUpDate ? new Date(nextFollowUpDate) : null,
      status: 'pending',
      followUpHistory: [],
    });

    await newTask.save();
    await newTask.populate(['assignedTo', 'createdBy']);

    return successResponse(newTask, 'Task created successfully');
  } catch (error: any) {
    console.error('Create task error:', error);
    return errorResponse(error.message || 'Failed to create task');
  }
}

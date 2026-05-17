import { NextRequest } from 'next/server';
import { connectDB } from '@/lib/mongodb';
import { Contact } from '@/lib/models';
import {
  getAuthSession,
  unauthorizedResponse,
  successResponse,
  errorResponse,
  getContactAccessFilter,
} from '@/lib/api-utils';

export async function GET(req: NextRequest) {
  try {
    const session = await getAuthSession();
    if (!session?.user?.id) {
      return unauthorizedResponse();
    }

    await connectDB();

    const filter = await getContactAccessFilter(session.user.id);
    if (!filter) {
      return unauthorizedResponse();
    }

    const contacts = await Contact.find(filter)
      .populate('unionId')
      .sort({ createdAt: -1 });

    return successResponse(contacts);
  } catch (error: any) {
    console.error('Get contacts error:', error);
    return errorResponse(error.message || 'Failed to fetch contacts');
  }
}

export async function POST(req: NextRequest) {
  try {
    const session = await getAuthSession();
    if (!session?.user?.id) {
      return unauthorizedResponse();
    }

    await connectDB();

    const { name, phone, email, address, unionId, photo } = await req.json();

    if (!name || !phone || !email || !address || !unionId) {
      return errorResponse('Missing required fields', 400);
    }

    const newContact = new Contact({
      name,
      phone,
      email,
      address,
      unionId,
      photo: photo || null,
      status: 'active',
    });

    await newContact.save();
    await newContact.populate('unionId');

    return successResponse(newContact, 'Contact created successfully');
  } catch (error: any) {
    console.error('Create contact error:', error);
    return errorResponse(error.message || 'Failed to create contact');
  }
}

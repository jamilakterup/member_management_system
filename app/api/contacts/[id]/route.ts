import { NextRequest } from 'next/server';
import { connectDB } from '@/lib/mongodb';
import { Contact } from '@/lib/models';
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

    const contact = await Contact.findById(id).populate('unionId');
    if (!contact) {
      return errorResponse('Contact not found', 404);
    }

    return successResponse(contact);
  } catch (error: any) {
    console.error('Get contact error:', error);
    return errorResponse(error.message || 'Failed to fetch contact');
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

    const { name, phone, email, address, status, photo } = await req.json();

    const contact = await Contact.findByIdAndUpdate(
      id,
      {
        ...(name && { name }),
        ...(phone && { phone }),
        ...(email && { email }),
        ...(address && { address }),
        ...(status && { status }),
        ...(photo && { photo }),
      },
      { new: true }
    ).populate('unionId');

    if (!contact) {
      return errorResponse('Contact not found', 404);
    }

    return successResponse(contact, 'Contact updated successfully');
  } catch (error: any) {
    console.error('Update contact error:', error);
    return errorResponse(error.message || 'Failed to update contact');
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

    const contact = await Contact.findByIdAndDelete(id);
    if (!contact) {
      return errorResponse('Contact not found', 404);
    }

    return successResponse({ message: 'Contact deleted successfully' });
  } catch (error: any) {
    console.error('Delete contact error:', error);
    return errorResponse(error.message || 'Failed to delete contact');
  }
}

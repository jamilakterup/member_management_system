import { NextRequest } from 'next/server';
import { connectDB } from '@/lib/mongodb';
import { AccessToken } from '@/lib/models';
import {
  getAuthSession,
  unauthorizedResponse,
  successResponse,
  errorResponse,
} from '@/lib/api-utils';

export async function DELETE(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const session = await getAuthSession();
    if (!session?.user?.id) {
      return unauthorizedResponse();
    }

    await connectDB();
    const { id } = await params;

    const token = await AccessToken.findOneAndUpdate(
      { _id: id, createdBy: session.user.id },
      { status: 'revoked' },
      { new: true }
    );

    if (!token) {
      return errorResponse('Token not found', 404);
    }

    return successResponse({ message: 'Token revoked successfully' });
  } catch (error: any) {
    console.error('Revoke token error:', error);
    return errorResponse(error.message || 'Failed to revoke token');
  }
}

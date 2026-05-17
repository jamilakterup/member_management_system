import { NextRequest } from 'next/server';
import { connectDB } from '@/lib/mongodb';
import { AccessToken } from '@/lib/models';
import {
  getAuthSession,
  unauthorizedResponse,
  successResponse,
  errorResponse,
} from '@/lib/api-utils';
import crypto from 'crypto';

export async function GET(req: NextRequest) {
  try {
    const session = await getAuthSession();
    if (!session?.user?.id) {
      return unauthorizedResponse();
    }

    await connectDB();

    const tokens = await AccessToken.find({
      createdBy: session.user.id,
    }).sort({ createdAt: -1 });

    return successResponse(
      tokens.map((t) => ({
        id: t._id,
        status: t.status,
        expiresAt: t.expiresAt,
        createdAt: t.createdAt,
        // Don't send actual token to client after creation
        token: t.status === 'active' ? t.token.substring(0, 10) + '...' : t.token,
      }))
    );
  } catch (error: any) {
    console.error('Get tokens error:', error);
    return errorResponse(error.message || 'Failed to fetch tokens');
  }
}

export async function POST(req: NextRequest) {
  try {
    const session = await getAuthSession();
    if (!session?.user?.id) {
      return unauthorizedResponse();
    }

    await connectDB();

    // Generate unique token
    const token = crypto.randomBytes(32).toString('hex');
    const expiresAt = new Date(Date.now() + 60 * 60 * 1000); // 1 hour

    const newToken = new AccessToken({
      token,
      createdBy: session.user.id,
      expiresAt,
      status: 'active',
    });

    await newToken.save();

    return successResponse(
      {
        id: newToken._id,
        token: newToken.token,
        expiresAt: newToken.expiresAt,
        message: 'Share this token with view-only users. It expires in 1 hour.',
      },
      'Token generated successfully'
    );
  } catch (error: any) {
    console.error('Generate token error:', error);
    return errorResponse(error.message || 'Failed to generate token');
  }
}

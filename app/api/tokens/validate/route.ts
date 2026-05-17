import { NextRequest } from 'next/server';
import { connectDB } from '@/lib/mongodb';
import { AccessToken } from '@/lib/models';
import { badRequestResponse, successResponse, errorResponse } from '@/lib/api-utils';

export async function POST(req: NextRequest) {
  try {
    await connectDB();

    const { token } = await req.json();

    if (!token) {
      return badRequestResponse('Token is required');
    }

    const accessToken = await AccessToken.findOne({
      token,
      status: 'active',
      expiresAt: { $gt: new Date() },
    });

    if (!accessToken) {
      return errorResponse('Invalid or expired token', 401);
    }

    return successResponse(
      {
        valid: true,
        expiresAt: accessToken.expiresAt,
      },
      'Token is valid'
    );
  } catch (error: any) {
    console.error('Validate token error:', error);
    return errorResponse(error.message || 'Failed to validate token');
  }
}

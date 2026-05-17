import { NextRequest } from 'next/server';
import { connectDB } from '@/lib/mongodb';
import { User, PasswordReset } from '@/lib/models';
import { badRequestResponse, successResponse, errorResponse } from '@/lib/api-utils';
import crypto from 'crypto';

export async function POST(req: NextRequest) {
  try {
    await connectDB();

    const { email } = await req.json();

    if (!email) {
      return badRequestResponse('Email is required');
    }

    // Check if user exists
    const user = await User.findOne({ email });
    if (!user) {
      // Don't reveal if email exists
      return successResponse({ message: 'If email exists, reset link will be sent' });
    }

    // Generate reset token
    const resetToken = crypto.randomBytes(32).toString('hex');
    const expiresAt = new Date(Date.now() + 30 * 60 * 1000); // 30 minutes

    // Save reset token
    await PasswordReset.create({
      email,
      token: resetToken,
      expiresAt,
    });

    // In production, send email with reset link
    const resetLink = `${process.env.NEXTAUTH_URL}/reset-password/${resetToken}`;
    console.log('Password reset link:', resetLink);
    // TODO: Send email via nodemailer

    return successResponse(
      { message: 'Password reset link sent to email' },
      'Check your email for password reset instructions'
    );
  } catch (error: any) {
    console.error('Forgot password error:', error);
    return errorResponse(error.message || 'Failed to process password reset');
  }
}

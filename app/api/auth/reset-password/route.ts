import { NextRequest } from 'next/server';
import bcrypt from 'bcryptjs';
import { connectDB } from '@/lib/mongodb';
import { User, PasswordReset } from '@/lib/models';
import { badRequestResponse, successResponse, errorResponse } from '@/lib/api-utils';

export async function POST(req: NextRequest) {
  try {
    await connectDB();

    const { token, password } = await req.json();

    if (!token || !password) {
      return badRequestResponse('Token and password are required');
    }

    // Check if reset token is valid
    const resetRecord = await PasswordReset.findOne({
      token,
      used: false,
      expiresAt: { $gt: new Date() },
    });

    if (!resetRecord) {
      return badRequestResponse('Invalid or expired reset token');
    }

    // Find user and update password
    const user = await User.findOne({ email: resetRecord.email });
    if (!user) {
      return badRequestResponse('User not found');
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    user.password = hashedPassword;
    await user.save();

    // Mark reset token as used
    resetRecord.used = true;
    await resetRecord.save();

    return successResponse({ message: 'Password reset successfully' });
  } catch (error: any) {
    console.error('Reset password error:', error);
    return errorResponse(error.message || 'Failed to reset password');
  }
}

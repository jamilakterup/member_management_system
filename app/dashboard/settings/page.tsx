'use client';

import { useState, useEffect } from 'react';
import { useSession } from 'next-auth/react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Copy, Check, Trash2 } from 'lucide-react';

interface Token {
  id: string;
  token: string;
  expiresAt: string;
  status: string;
}

export default function SettingsPage() {
  const { data: session } = useSession();
  const [tokens, setTokens] = useState<Token[]>([]);
  const [loading, setLoading] = useState(true);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [newPassword, setNewPassword] = useState('');
  const [passwordError, setPasswordError] = useState('');

  useEffect(() => {
    fetchTokens();
  }, []);

  const fetchTokens = async () => {
    try {
      setLoading(true);
      const res = await fetch('/api/tokens');
      const data = await res.json();
      setTokens(data.data || []);
    } catch (error) {
      console.error('Error fetching tokens:', error);
    } finally {
      setLoading(false);
    }
  };

  const generateToken = async () => {
    try {
      const res = await fetch('/api/tokens', { method: 'POST' });
      const data = await res.json();
      if (res.ok) {
        setTokens([data.data, ...tokens]);
        // Copy to clipboard
        navigator.clipboard.writeText(data.data.token);
        setCopiedId(data.data.id);
        setTimeout(() => setCopiedId(null), 2000);
      }
    } catch (error) {
      console.error('Error generating token:', error);
    }
  };

  const revokeToken = async (id: string) => {
    if (!confirm('Are you sure you want to revoke this token?')) return;
    try {
      const res = await fetch(`/api/tokens/${id}`, { method: 'DELETE' });
      if (res.ok) {
        setTokens(tokens.filter((t) => t.id !== id));
      }
    } catch (error) {
      console.error('Error revoking token:', error);
    }
  };

  const copyToClipboard = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleChangePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setPasswordError('');

    if (newPassword.length < 8) {
      setPasswordError('Password must be at least 8 characters');
      return;
    }

    try {
      // In production, implement a change password API endpoint
      alert('Password change feature coming soon');
      setNewPassword('');
    } catch (error) {
      setPasswordError('Failed to change password');
    }
  };

  return (
    <div className="space-y-6 max-w-4xl">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Settings</h1>
        <p className="text-gray-600 mt-2">Manage your account and security settings</p>
      </div>

      {/* Account Info */}
      <Card>
        <CardHeader>
          <CardTitle>Account Information</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <label className="text-sm font-medium text-gray-700">Name</label>
            <Input value={session?.user?.name || ''} disabled />
          </div>
          <div>
            <label className="text-sm font-medium text-gray-700">Email</label>
            <Input value={session?.user?.email || ''} disabled />
          </div>
          <div>
            <label className="text-sm font-medium text-gray-700">Role</label>
            <Input value={session?.user?.role || ''} disabled />
          </div>
          {session?.user?.adminLevel && (
            <div>
              <label className="text-sm font-medium text-gray-700">Admin Level</label>
              <Input value={session.user.adminLevel} disabled />
            </div>
          )}
        </CardContent>
      </Card>

      {/* Change Password */}
      <Card>
        <CardHeader>
          <CardTitle>Change Password</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleChangePassword} className="space-y-4">
            {passwordError && (
              <div className="p-3 bg-red-50 border border-red-200 rounded text-red-600 text-sm">
                {passwordError}
              </div>
            )}
            <div>
              <label className="text-sm font-medium text-gray-700">New Password</label>
              <Input
                type="password"
                placeholder="Enter new password"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                required
              />
              <p className="text-xs text-gray-500 mt-1">Minimum 8 characters</p>
            </div>
            <Button type="submit">Update Password</Button>
          </form>
        </CardContent>
      </Card>

      {/* View-Only Tokens */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>View-Only Access Tokens</CardTitle>
            <Button onClick={generateToken} className="gap-2">
              Generate New Token
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-gray-600 mb-4">
            Share these tokens with users who need read-only access for 1 hour.
          </p>

          {loading ? (
            <div className="space-y-2">
              {[1, 2].map((i) => (
                <div key={i} className="h-12 bg-gray-100 rounded animate-pulse" />
              ))}
            </div>
          ) : tokens.length === 0 ? (
            <div className="text-center py-8 text-gray-500">
              <p>No tokens generated yet</p>
              <Button onClick={generateToken} variant="outline" className="mt-4">
                Create First Token
              </Button>
            </div>
          ) : (
            <div className="space-y-3">
              {tokens.map((token) => (
                <div
                  key={token.id}
                  className={`p-4 border rounded-lg ${
                    token.status === 'active'
                      ? 'border-green-200 bg-green-50'
                      : 'border-gray-200 bg-gray-50 opacity-50'
                  }`}
                >
                  <div className="flex items-center justify-between gap-4 mb-2">
                    <div className="flex-1">
                      <code className="text-sm font-mono bg-gray-100 p-2 rounded block break-all">
                        {token.token}
                      </code>
                    </div>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => copyToClipboard(token.token, token.id)}
                    >
                      {copiedId === token.id ? (
                        <>
                          <Check className="w-4 h-4 mr-2" />
                          Copied
                        </>
                      ) : (
                        <>
                          <Copy className="w-4 h-4 mr-2" />
                          Copy
                        </>
                      )}
                    </Button>
                  </div>
                  <div className="flex items-center justify-between text-sm text-gray-600">
                    <span>
                      Expires: {new Date(token.expiresAt).toLocaleString()}
                    </span>
                    {token.status === 'active' && (
                      <Button
                        size="sm"
                        variant="ghost"
                        onClick={() => revokeToken(token.id)}
                      >
                        <Trash2 className="w-4 h-4 text-red-600" />
                      </Button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}

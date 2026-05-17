'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Users, Clock, LogOut, Search } from 'lucide-react';

interface Contact {
  _id: string;
  name: string;
  phone: string;
  email: string;
  upozilla?: string;
  thana?: string;
  union?: string;
  address?: string;
}

export default function ViewOnlyPage() {
  const router = useRouter();
  const [contacts, setContacts] = useState<Contact[]>([]);
  const [filteredContacts, setFilteredContacts] = useState<Contact[]>([]);
  const [loading, setLoading] = useState(true);
  const [timeLeft, setTimeLeft] = useState<number>(3600); // 1 hour in seconds
  
  // Filter states
  const [nameFilter, setNameFilter] = useState('');
  const [upozillaFilter, setUpozillaFilter] = useState('');
  const [thanaFilter, setThanaFilter] = useState('');
  const [unionFilter, setUnionFilter] = useState('');
  
  // Get unique values for dropdown filters
  const upozillas = Array.from(new Set(contacts.map(c => c.upozilla).filter(Boolean)));
  const thanas = Array.from(new Set(contacts
    .filter(c => !upozillaFilter || c.upozilla === upozillaFilter)
    .map(c => c.thana)
    .filter(Boolean)));
  const unions = Array.from(new Set(contacts
    .filter(c => (!upozillaFilter || c.upozilla === upozillaFilter) && (!thanaFilter || c.thana === thanaFilter))
    .map(c => c.union)
    .filter(Boolean)));

  useEffect(() => {
    const token = sessionStorage.getItem('viewToken');
    const expiresAt = sessionStorage.getItem('viewTokenExpires');

    if (!token || !expiresAt) {
      router.push('/token-login');
      return;
    }

    // Check token expiration
    const expiresTime = new Date(expiresAt).getTime();
    const now = new Date().getTime();
    const remaining = Math.floor((expiresTime - now) / 1000);

    if (remaining <= 0) {
      sessionStorage.removeItem('viewToken');
      sessionStorage.removeItem('viewTokenExpires');
      router.push('/token-login');
      return;
    }

    setTimeLeft(remaining);

    // Update countdown
    const interval = setInterval(() => {
      setTimeLeft((t) => {
        if (t <= 1) {
          sessionStorage.removeItem('viewToken');
          sessionStorage.removeItem('viewTokenExpires');
          router.push('/token-login');
          return 0;
        }
        return t - 1;
      });
    }, 1000);

    // Fetch data
    fetchData();

    return () => clearInterval(interval);
  }, [router]);

  const fetchData = async () => {
    try {
      // Use demo data for view-only access
      const DEMO_CONTACTS: Contact[] = [
        { _id: '1', name: 'Ahmed Khan', phone: '01700000001', email: 'ahmed@example.com', upozilla: 'Dhaka Upazila', thana: 'Dhaka Thana', union: 'Dhaka Union', address: 'Dhaka District' },
        { _id: '2', name: 'Fatima Begum', phone: '01700000002', email: 'fatima@example.com', upozilla: 'Dhaka Upazila', thana: 'Dhaka Thana', union: 'Motijheel Union', address: 'Dhaka District' },
        { _id: '3', name: 'Mohammed Ali', phone: '01700000003', email: 'ali@example.com', upozilla: 'Chittagong Upazila', thana: 'Chittagong Thana', union: 'Patenga Union', address: 'Chittagong District' },
        { _id: '4', name: 'Aisha Rahman', phone: '01700000004', email: 'aisha@example.com', upozilla: 'Rajshahi Upazila', thana: 'Rajshahi Thana', union: 'Rajshahi Union', address: 'Rajshahi District' },
        { _id: '5', name: 'Hassan Ahmed', phone: '01700000005', email: 'hassan@example.com', upozilla: 'Khulna Upazila', thana: 'Khulna Thana', union: 'Khulna Union', address: 'Khulna District' },
        { _id: '6', name: 'Karim Hassan', phone: '01700000006', email: 'karim@example.com', upozilla: 'Dhaka Upazila', thana: 'Uttara Thana', union: 'Uttara Union', address: 'Dhaka District' },
        { _id: '7', name: 'Nadia Khan', phone: '01700000007', email: 'nadia@example.com', upozilla: 'Chittagong Upazila', thana: 'Chittagong Thana', union: 'Bayazid Union', address: 'Chittagong District' },
      ];

      setContacts(DEMO_CONTACTS);
      setFilteredContacts(DEMO_CONTACTS);
    } catch (error) {
      console.error('[v0] Error fetching data:', error);
    } finally {
      setLoading(false);
    }
  };

  // Apply filters whenever filter values change
  useEffect(() => {
    let filtered = contacts;

    if (upozillaFilter) {
      filtered = filtered.filter(c => c.upozilla === upozillaFilter);
    }
    if (thanaFilter) {
      filtered = filtered.filter(c => c.thana === thanaFilter);
    }
    if (unionFilter) {
      filtered = filtered.filter(c => c.union === unionFilter);
    }
    if (nameFilter) {
      filtered = filtered.filter(c => c.name.toLowerCase().includes(nameFilter.toLowerCase()));
    }

    setFilteredContacts(filtered);
  }, [contacts, nameFilter, upozillaFilter, thanaFilter, unionFilter]);

  const handleLogout = () => {
    sessionStorage.removeItem('viewToken');
    sessionStorage.removeItem('viewTokenExpires');
    router.push('/token-login');
  };

  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;

  return (
    <div className="min-h-screen bg-gray-100 p-4">
      <div className="max-w-6xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Data View</h1>
            <p className="text-gray-600 mt-2">Read-only access - View all contacts and tasks</p>
          </div>
          <div className="space-y-2 text-right">
            <div className={`text-lg font-semibold ${timeLeft < 300 ? 'text-red-600' : 'text-gray-900'}`}>
              <Clock className="w-5 h-5 inline mr-2" />
              {String(minutes).padStart(2, '0')}:{String(seconds).padStart(2, '0')}
            </div>
            <Button
              variant="destructive"
              onClick={handleLogout}
              className="gap-2"
            >
              <LogOut className="w-4 h-4" />
              Logout
            </Button>
          </div>
        </div>

        {/* Warning */}
        {timeLeft < 300 && (
          <div className="p-4 bg-red-50 border border-red-200 rounded-lg text-red-700">
            <p className="font-semibold">Session Expiring Soon</p>
            <p className="text-sm">Your access will expire in {minutes}:{String(seconds).padStart(2, '0')}. You will need a new token to continue.</p>
          </div>
        )}

        {/* Filter Section */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Search className="w-5 h-5" />
              Search & Filter Contacts
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
              {/* Name Search */}
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-700">Name</label>
                <Input
                  placeholder="Search by name..."
                  value={nameFilter}
                  onChange={(e) => setNameFilter(e.target.value)}
                  type="text"
                />
              </div>

              {/* Upozilla Filter */}
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-700">Upozilla</label>
                <select
                  value={upozillaFilter}
                  onChange={(e) => {
                    setUpozillaFilter(e.target.value);
                    setThanaFilter('');
                    setUnionFilter('');
                  }}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="">All Upozillas</option>
                  {upozillas.map(upozilla => (
                    <option key={upozilla} value={upozilla}>{upozilla}</option>
                  ))}
                </select>
              </div>

              {/* Thana Filter */}
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-700">Thana</label>
                <select
                  value={thanaFilter}
                  onChange={(e) => {
                    setThanaFilter(e.target.value);
                    setUnionFilter('');
                  }}
                  disabled={!upozillaFilter}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-gray-100 disabled:cursor-not-allowed"
                >
                  <option value="">All Thanas</option>
                  {thanas.map(thana => (
                    <option key={thana} value={thana}>{thana}</option>
                  ))}
                </select>
              </div>

              {/* Union Filter */}
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-700">Union</label>
                <select
                  value={unionFilter}
                  onChange={(e) => setUnionFilter(e.target.value)}
                  disabled={!thanaFilter}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-gray-100 disabled:cursor-not-allowed"
                >
                  <option value="">All Unions</option>
                  {unions.map(union => (
                    <option key={union} value={union}>{union}</option>
                  ))}
                </select>
              </div>

              {/* Reset Button */}
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-700">&nbsp;</label>
                <Button
                  onClick={() => {
                    setNameFilter('');
                    setUpozillaFilter('');
                    setThanaFilter('');
                    setUnionFilter('');
                  }}
                  variant="outline"
                  className="w-full"
                >
                  Reset Filters
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <Card className="border-l-4 border-l-blue-500">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Total Contacts</p>
                  <p className="text-3xl font-bold text-gray-900 mt-1">{contacts.length}</p>
                  <p className="text-xs text-gray-500 mt-2">Showing {filteredContacts.length}</p>
                </div>
                <div className="bg-blue-50 p-3 rounded-lg">
                  <Users className="w-6 h-6 text-blue-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-l-4 border-l-purple-500">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Total Upozillas</p>
                  <p className="text-3xl font-bold text-gray-900 mt-1">{upozillas.length}</p>
                  <p className="text-xs text-gray-500 mt-2">Administrative areas</p>
                </div>
                <div className="bg-purple-50 p-3 rounded-lg">
                  <svg className="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 20l-5.447-2.724A1 1 0 003 16.382V5.618a1 1 0 011.553-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-1.553-.894L15 9" />
                  </svg>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-l-4 border-l-green-500">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Total Thanas</p>
                  <p className="text-3xl font-bold text-gray-900 mt-1">{Array.from(new Set(contacts.map(c => c.thana).filter(Boolean))).length}</p>
                  <p className="text-xs text-gray-500 mt-2">Sub-districts</p>
                </div>
                <div className="bg-green-50 p-3 rounded-lg">
                  <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5.581m0 0H9m0 0h5.581M9 7h.01M9 11h.01M9 15h.01M13 7h.01M13 11h.01M13 15h.01" />
                  </svg>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-l-4 border-l-orange-500">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Total Unions</p>
                  <p className="text-3xl font-bold text-gray-900 mt-1">{Array.from(new Set(contacts.map(c => c.union).filter(Boolean))).length}</p>
                  <p className="text-xs text-gray-500 mt-2">Villages</p>
                </div>
                <div className="bg-orange-50 p-3 rounded-lg">
                  <svg className="w-6 h-6 text-orange-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Contacts Table */}
        <Card>
          <CardHeader>
            <CardTitle>Contacts ({filteredContacts.length})</CardTitle>
          </CardHeader>
          <CardContent>
            {loading ? (
              <div className="space-y-2">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="h-12 bg-gray-100 rounded animate-pulse" />
                ))}
              </div>
            ) : filteredContacts.length === 0 ? (
              <p className="text-gray-500 text-center py-8">No contacts found matching your filters</p>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead className="border-b bg-gray-50">
                    <tr className="text-left text-gray-600">
                      <th className="p-3">Name</th>
                      <th className="p-3">Phone</th>
                      <th className="p-3">Email</th>
                      <th className="p-3">Upozilla</th>
                      <th className="p-3">Thana</th>
                      <th className="p-3">Union</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredContacts.map((contact) => (
                      <tr key={contact._id} className="border-b hover:bg-gray-50">
                        <td className="p-3 font-medium">{contact.name}</td>
                        <td className="p-3 text-blue-600">{contact.phone}</td>
                        <td className="p-3 text-gray-600">{contact.email}</td>
                        <td className="p-3">{contact.upozilla || '—'}</td>
                        <td className="p-3">{contact.thana || '—'}</td>
                        <td className="p-3">{contact.union || '—'}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Footer */}
        <div className="text-center text-sm text-gray-600 pb-4">
          <p>This is a read-only view. No modifications can be made.</p>
        </div>
      </div>
    </div>
  );
}

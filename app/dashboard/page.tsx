'use client';

import { useEffect, useState } from 'react';
import { useSession } from 'next-auth/react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Users, CheckSquare, Calendar, AlertCircle } from 'lucide-react';

interface DashboardStats {
  totalContacts: number;
  totalTasks: number;
  pendingTasks: number;
  todayFollowUps: number;
  unreadNotifications: number;
}

export default function DashboardPage() {
  const { data: session } = useSession();
  const [stats, setStats] = useState<DashboardStats>({
    totalContacts: 0,
    totalTasks: 0,
    pendingTasks: 0,
    todayFollowUps: 0,
    unreadNotifications: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        // Use demo data for immediate display
        const contacts = [
          { _id: '1', name: 'Ahmed Khan', phone: '01700000001' },
          { _id: '2', name: 'Fatima Begum', phone: '01700000002' },
          { _id: '3', name: 'Mohammed Ali', phone: '01700000003' },
        ];
        const tasks = [
          { 
            _id: '1', 
            title: 'Community Meeting',
            status: 'pending',
            nextFollowUpDate: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000),
          },
          { 
            _id: '2', 
            title: 'Document Collection',
            status: 'pending',
            nextFollowUpDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
          },
        ];
        const notifications = [];

        const now = new Date();
        const todayStart = new Date(now.getFullYear(), now.getMonth(), now.getDate());
        const todayEnd = new Date(todayStart.getTime() + 24 * 60 * 60 * 1000);

        const todayFollowUps = tasks.filter((task: any) => {
          const followUpDate = task.nextFollowUpDate ? new Date(task.nextFollowUpDate) : null;
          return followUpDate && followUpDate >= todayStart && followUpDate < todayEnd;
        }).length;

        setStats({
          totalContacts: contacts.length,
          totalTasks: tasks.length,
          pendingTasks: tasks.filter((t: any) => t.status === 'pending').length,
          todayFollowUps,
          unreadNotifications: notifications.filter((n: any) => !n.isRead).length,
        });
      } catch (error) {
        console.error('[v0] Dashboard fetch error:', error);
        // Use demo data on error
        setStats({
          totalContacts: 3,
          totalTasks: 2,
          pendingTasks: 2,
          todayFollowUps: 0,
          unreadNotifications: 0,
        });
      } finally {
        setLoading(false);
      }
    };

    if (session?.user) {
      fetchStats();
    }
  }, [session]);

  const statItems = [
    {
      title: 'Total Contacts',
      value: stats.totalContacts,
      icon: Users,
      color: 'bg-blue-50 text-blue-600',
    },
    {
      title: 'Total Tasks',
      value: stats.totalTasks,
      icon: CheckSquare,
      color: 'bg-green-50 text-green-600',
    },
    {
      title: 'Pending Tasks',
      value: stats.pendingTasks,
      icon: AlertCircle,
      color: 'bg-yellow-50 text-yellow-600',
    },
    {
      title: `Today's Follow-ups`,
      value: stats.todayFollowUps,
      icon: Calendar,
      color: 'bg-purple-50 text-purple-600',
    },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-gray-600 mt-2">Welcome back, {session?.user?.name}!</p>
      </div>

      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {[1, 2, 3, 4].map((i) => (
            <Card key={i} className="animate-pulse">
              <CardContent className="p-6">
                <div className="h-4 bg-gray-200 rounded w-3/4 mb-4"></div>
                <div className="h-8 bg-gray-200 rounded w-1/2"></div>
              </CardContent>
            </Card>
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {statItems.map((item, index) => {
            const Icon = item.icon;
            return (
              <Card key={index}>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-600">{item.title}</p>
                      <p className="text-3xl font-bold text-gray-900 mt-2">{stats[Object.keys(stats)[index] as keyof DashboardStats]}</p>
                    </div>
                    <div className={`${item.color} p-3 rounded-lg`}>
                      <Icon className="w-6 h-6" />
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      )}

      <Card>
        <CardHeader>
          <CardTitle>Quick Stats</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3 text-sm">
            <div className="flex justify-between items-center pb-3 border-b">
              <span className="text-gray-600">Completion Rate</span>
              <span className="font-semibold">
                {stats.totalTasks > 0
                  ? Math.round(((stats.totalTasks - stats.pendingTasks) / stats.totalTasks) * 100)
                  : 0}%
              </span>
            </div>
            <div className="flex justify-between items-center pb-3 border-b">
              <span className="text-gray-600">Unread Notifications</span>
              <span className="font-semibold">{stats.unreadNotifications}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-gray-600">Average Contacts per Union</span>
              <span className="font-semibold">
                {stats.totalContacts > 0 ? Math.round(stats.totalContacts / 5) : 0}
              </span>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

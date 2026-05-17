'use client';

import { useEffect, useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Calendar, AlertCircle } from 'lucide-react';
import { formatDistanceToNow, isPast, isToday } from 'date-fns';

interface Task {
  _id: string;
  title: string;
  nextFollowUpDate?: string;
  dueDate: string;
  status: string;
  assignedTo?: { name: string };
  followUpHistory: any[];
}

export default function FollowUpsPage() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<'today' | 'overdue' | 'upcoming' | 'all'>('all');

  useEffect(() => {
    fetchTasks();
  }, []);

  const fetchTasks = async () => {
    try {
      setLoading(true);
      const res = await fetch('/api/tasks');
      const data = await res.json();
      // Filter only tasks with follow-up dates
      const tasksWithFollowUps = (data.data || []).filter((t: Task) => t.nextFollowUpDate);
      setTasks(tasksWithFollowUps);
    } catch (error) {
      console.error('Error fetching tasks:', error);
    } finally {
      setLoading(false);
    }
  };

  const now = new Date();
  const todayStart = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const todayEnd = new Date(todayStart.getTime() + 24 * 60 * 60 * 1000);

  const filteredTasks = tasks.filter((task) => {
    const followUpDate = task.nextFollowUpDate ? new Date(task.nextFollowUpDate) : null;
    if (!followUpDate) return false;

    switch (filter) {
      case 'today':
        return followUpDate >= todayStart && followUpDate < todayEnd;
      case 'overdue':
        return followUpDate < todayStart;
      case 'upcoming':
        return followUpDate >= todayEnd;
      default:
        return true;
    }
  });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Follow-ups</h1>
        <p className="text-gray-600 mt-2">Track and manage follow-up dates</p>
      </div>

      <div className="flex gap-2">
        {['all', 'today', 'overdue', 'upcoming'].map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f as any)}
            className={`px-4 py-2 rounded-lg font-medium transition ${
              filter === f
                ? 'bg-blue-600 text-white'
                : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
            }`}
          >
            {f.charAt(0).toUpperCase() + f.slice(1)}
          </button>
        ))}
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Follow-up Schedule</CardTitle>
        </CardHeader>
        <CardContent>
          {loading ? (
            <div className="space-y-3">
              {[1, 2, 3].map((i) => (
                <div key={i} className="h-16 bg-gray-100 rounded animate-pulse" />
              ))}
            </div>
          ) : filteredTasks.length === 0 ? (
            <div className="text-center py-12">
              <Calendar className="w-12 h-12 text-gray-300 mx-auto mb-4" />
              <p className="text-gray-500">No follow-ups found for this filter</p>
            </div>
          ) : (
            <div className="space-y-4">
              {filteredTasks.map((task) => {
                const followUpDate = new Date(task.nextFollowUpDate!);
                const isOverdue = isPast(followUpDate) && !isToday(followUpDate);
                const isOverdueToday = isToday(followUpDate);

                return (
                  <div
                    key={task._id}
                    className={`p-4 border rounded-lg ${
                      isOverdue
                        ? 'bg-red-50 border-red-200'
                        : isOverdueToday
                        ? 'bg-yellow-50 border-yellow-200'
                        : 'border-gray-200'
                    }`}
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <h3 className="font-semibold text-gray-900">{task.title}</h3>
                          {isOverdue && (
                            <div className="flex items-center gap-1 text-red-600 text-xs bg-red-100 px-2 py-1 rounded">
                              <AlertCircle className="w-3 h-3" />
                              Overdue
                            </div>
                          )}
                          {isOverdueToday && (
                            <div className="text-yellow-600 text-xs bg-yellow-100 px-2 py-1 rounded">
                              Due Today
                            </div>
                          )}
                        </div>
                        <p className="text-sm text-gray-600 mb-2">{task.description}</p>
                        <div className="flex gap-4 text-sm text-gray-500">
                          <span>Follow-up: {followUpDate.toLocaleDateString()}</span>
                          {task.assignedTo && <span>Contact: {task.assignedTo.name}</span>}
                          <span>Notes: {task.followUpHistory.length}</span>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-sm font-semibold text-gray-900">
                          {formatDistanceToNow(followUpDate, { addSuffix: true })}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}

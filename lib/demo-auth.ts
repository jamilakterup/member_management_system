// Demo authentication - Works without MongoDB
// Perfect for immediate testing and demonstration

export interface DemoUser {
  id: string;
  email: string;
  name: string;
  role: 'admin' | 'upazila_admin' | 'union_admin';
  district?: string;
  upazila?: string;
  union?: string;
}

const DEMO_USERS: Record<string, DemoUser & { password: string }> = {
  'admin@example.com': {
    id: '1',
    email: 'admin@example.com',
    name: 'District Admin',
    password: 'Admin@123',
    role: 'admin',
    district: 'Dhaka',
  },
  'upazila@example.com': {
    id: '2',
    email: 'upazila@example.com',
    name: 'Upazila Officer',
    password: 'Upazila@123',
    role: 'upazila_admin',
    district: 'Dhaka',
    upazila: 'Motijheel',
  },
};

export async function validateDemoUser(email: string, password: string): Promise<DemoUser | null> {
  const user = DEMO_USERS[email];
  if (user && user.password === password) {
    const { password: _, ...userWithoutPassword } = user;
    return userWithoutPassword;
  }
  return null;
}

export function getDemoUser(email: string): DemoUser | null {
  const user = DEMO_USERS[email];
  if (user) {
    const { password: _, ...userWithoutPassword } = user;
    return userWithoutPassword;
  }
  return null;
}

export const DEMO_CONTACTS = [
  {
    _id: '1',
    name: 'Ahmed Khan',
    phone: '01700000001',
    email: 'ahmed@example.com',
    address: 'Dhaka, Bangladesh',
    photoUrl: null,
    district: 'Dhaka',
    upazila: 'Motijheel',
    union: 'Union 1',
    status: 'active',
  },
  {
    _id: '2',
    name: 'Fatima Begum',
    phone: '01700000002',
    email: 'fatima@example.com',
    address: 'Dhaka, Bangladesh',
    photoUrl: null,
    district: 'Dhaka',
    upazila: 'Motijheel',
    union: 'Union 2',
    status: 'active',
  },
];

export const DEMO_TASKS = [
  {
    _id: '1',
    title: 'Community Meeting',
    description: 'Organize meeting with local leaders',
    assignedTo: '1',
    dueDate: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000),
    status: 'pending',
    notes: 'Meeting scheduled for Friday',
    nextFollowUpDate: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000),
  },
  {
    _id: '2',
    title: 'Document Collection',
    description: 'Collect required documents from contacts',
    assignedTo: '2',
    dueDate: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000),
    status: 'pending',
    notes: 'Documents needed for verification',
    nextFollowUpDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
  },
];

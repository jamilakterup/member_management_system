// Demo tokens for testing - in production these would be in MongoDB
export const DEMO_TOKENS = {
  'TOKEN-DISTRICT-001': {
    id: 'token-1',
    token: 'TOKEN-DISTRICT-001',
    createdBy: 'admin@example.com',
    expiresAt: new Date(Date.now() + 24 * 60 * 60 * 1000), // 24 hours
    accessLevel: 'view',
  },
  'TOKEN-UPAZILA-002': {
    id: 'token-2',
    token: 'TOKEN-UPAZILA-002',
    createdBy: 'upazila@example.com',
    expiresAt: new Date(Date.now() + 24 * 60 * 60 * 1000),
    accessLevel: 'view',
  },
  'TOKEN-UNION-003': {
    id: 'token-3',
    token: 'TOKEN-UNION-003',
    createdBy: 'union@example.com',
    expiresAt: new Date(Date.now() + 24 * 60 * 60 * 1000),
    accessLevel: 'view',
  },
};

export const DEMO_CONTACTS = [
  {
    _id: '1',
    name: 'Ahmed Khan',
    phone: '01700000001',
    email: 'ahmed@example.com',
    address: 'Dhaka District',
    district: 'Dhaka',
    upazila: 'Dhanmondi',
    union: 'Adabor',
  },
  {
    _id: '2',
    name: 'Fatima Begum',
    phone: '01700000002',
    email: 'fatima@example.com',
    address: 'Chittagong District',
    district: 'Chittagong',
    upazila: 'Kotwali',
    union: 'Anderkilla',
  },
  {
    _id: '3',
    name: 'Mohammed Ali',
    phone: '01700000003',
    email: 'ali@example.com',
    address: 'Sylhet District',
    district: 'Sylhet',
    upazila: 'Sylhet Sadar',
    union: 'Zindabazar',
  },
  {
    _id: '4',
    name: 'Aisha Rahman',
    phone: '01700000004',
    email: 'aisha@example.com',
    address: 'Rajshahi District',
    district: 'Rajshahi',
    upazila: 'Rajshahi Sadar',
    union: 'Boalia',
  },
  {
    _id: '5',
    name: 'Hassan Ahmed',
    phone: '01700000005',
    email: 'hassan@example.com',
    address: 'Khulna District',
    district: 'Khulna',
    upazila: 'Khulna Sadar',
    union: 'Khalishpur',
  },
];

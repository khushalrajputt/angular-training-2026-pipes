import { UserProfile } from '../models/user-profile.model';

export const DEMO_USER: UserProfile = {
  id: 101,
  fullName: 'Aarav Mehta',
  email: 'Aarav.mehta@demo.com',
  joinedAt: new Date('2024-10-05T09:15:00'),
  monthlySalary: 85000,
  completionRate: 0.7835,
  bio: `Aarav is a junior developer who loves clean code, coffee, and learning Angular. He is currently working on a dashboard that shows sales, alerts, and user activity in real time.`
};

export const DATE_FORMATS = {
  short: 'short',
  medium: 'medium',
  fullDate: 'fullDate',
  mediumTime: 'mediumTime'
} as const;

export const CURRENCY_CODES = ['INR', 'USD', 'EUR'] as const;


import { Users, UserPlus, UserCheck, TrendingUp } from 'lucide-react';
import { USERS_DARK, USERS_MID, USERS_LIGHT } from '../theme/sectionThemes';
import { GRADIENT_BAR } from '../theme/brandColors';

export const userStats = [
  { title: 'Total Users', value: '12,847', change: '+12.5%', icon: Users, positive: true },
  { title: 'New Users', value: '1,284', change: '+8.3%', icon: UserPlus, positive: true },
  { title: 'Active Users', value: '8,432', change: '+5.2%', icon: UserCheck, positive: true },
  { title: 'Growth Rate', value: '24.8%', change: '+2.1%', icon: TrendingUp, positive: true },
];

export const users = [
  { id: 1, name: 'John Doe', email: 'john@example.com', avatar: 'JD', sub: 'Pro', usage: 85, status: 'Active', lastActive: '2 mins ago' },
  { id: 2, name: 'Alice Smith', email: 'alice@example.com', avatar: 'AS', sub: 'Free', usage: 12, status: 'Active', lastActive: '5 mins ago' },
  { id: 3, name: 'Bob Johnson', email: 'bob@example.com', avatar: 'BJ', sub: 'Enterprise', usage: 98, status: 'Active', lastActive: '1 hour ago' },
  { id: 4, name: 'Emma Davis', email: 'emma@example.com', avatar: 'ED', sub: 'Pro', usage: 45, status: 'Inactive', lastActive: '2 days ago' },
  { id: 5, name: 'Michael Chen', email: 'michael@example.com', avatar: 'MC', sub: 'Enterprise', usage: 92, status: 'Active', lastActive: '10 mins ago' },
  { id: 6, name: 'Sarah Wilson', email: 'sarah@example.com', avatar: 'SW', sub: 'Pro', usage: 67, status: 'Active', lastActive: '30 mins ago' },
];

export const getSubBadgeStyle = (sub) => {
  switch (sub) {
    case 'Enterprise':
      return { backgroundColor: `${USERS_DARK}18`, color: USERS_DARK };
    case 'Pro':
      return { backgroundColor: `${USERS_MID}22`, color: USERS_MID };
    default:
      return { backgroundColor: '#8a8fa820', color: '#8a8fa8' };
  }
};

export const getStatusStyle = (status) => {
  return status === 'Active'
    ? { backgroundColor: `${USERS_MID}18`, color: USERS_DARK }
    : { backgroundColor: '#ff767520', color: '#dc2626' };
};

export const getUsageColor = (usage) => {
  if (usage >= 80) return `linear-gradient(to right, ${USERS_DARK}, ${USERS_MID})`;
  if (usage >= 50) return `linear-gradient(to right, ${USERS_MID}, ${USERS_LIGHT})`;
  return USERS_LIGHT;
};

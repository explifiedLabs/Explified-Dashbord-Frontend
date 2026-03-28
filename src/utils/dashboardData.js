import { UserPlus, LogIn, Users, Eye, Globe, Activity } from 'lucide-react';

export const metrics = [
  { icon: UserPlus, label: 'New Users', value: '1,247', change: '+12.5%' },
  { icon: LogIn, label: 'Login Success', value: '98.2%', change: '+2.1%' },
  { icon: Users, label: 'Active Users', value: '8,432', change: '+8.3%' },
  { icon: Eye, label: 'Page Views', value: '124,850', change: '+15.8%' },
  { icon: Globe, label: 'Total Reach', value: '45.2K', change: '-3.2%', isNegative: true },
  { icon: Activity, label: 'Sessions', value: '32,847', change: '+6.7%' },
];

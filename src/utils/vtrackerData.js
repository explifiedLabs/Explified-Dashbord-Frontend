import { Activity, Target, Zap, Clock } from 'lucide-react';
import { VTRACK_DARK, VTRACK_MID, VTRACK_LIGHT } from '../theme/sectionThemes';

export const trackerStats = [
  { title: 'Active Trackers', value: '28', change: '+3', icon: Activity, positive: true },
  { title: 'Goals Met', value: '12/15', change: '80%', icon: Target, positive: true },
  { title: 'Avg. Performance', value: '94.2%', change: '+2.8%', icon: Zap, positive: true },
  { title: 'Pending Reviews', value: '5', change: '-2', icon: Clock, positive: false },
];

export const trackers = [
  { name: 'Revenue Target Q1', progress: 85, status: 'On Track', trend: 'up', target: '$50K', current: '$42.5K' },
  { name: 'User Acquisition', progress: 62, status: 'Behind', trend: 'down', target: '10K', current: '6.2K' },
  { name: 'Customer Retention', progress: 95, status: 'Exceeding', trend: 'up', target: '90%', current: '95%' },
  { name: 'Product Launches', progress: 75, status: 'On Track', trend: 'up', target: '4', current: '3' },
  { name: 'Support Response Time', progress: 88, status: 'On Track', trend: 'up', target: '<2hrs', current: '1.4hrs' },
  { name: 'NPS Score', progress: 70, status: 'At Risk', trend: 'down', target: '50', current: '35' },
];

export function getStatusColor(status) {
  switch (status) {
    case 'Exceeding': return { backgroundColor: `${VTRACK_DARK}15`, color: VTRACK_DARK };
    case 'On Track': return { backgroundColor: `${VTRACK_MID}20`, color: VTRACK_MID };
    case 'Behind': return { backgroundColor: `${VTRACK_LIGHT}15`, color: VTRACK_LIGHT };
    case 'At Risk': return { backgroundColor: '#f0fdf4', color: '#166534' }; // Deep forest green for alerts
    default: return 'bg-[#f1f3f8] dark:bg-dark-border text-[#8a8fa8] dark:text-dark-muted';
  }
}

export function getProgressColor(progress) {
  if (progress >= 90) return VTRACK_DARK;
  if (progress >= 70) return VTRACK_MID;
  if (progress >= 50) return VTRACK_LIGHT;
  return '#34d399'; // Mint green fallback
}

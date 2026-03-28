import { Activity, Target, Zap, Clock } from 'lucide-react';
import { BRAND_DARK, BRAND_MID } from '../theme/brandColors';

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
    case 'Exceeding': return { backgroundColor: `${BRAND_DARK}15`, color: BRAND_DARK };
    case 'On Track': return { backgroundColor: `${BRAND_MID}20`, color: BRAND_MID };
    case 'Behind': return 'bg-[#fff0ef] dark:bg-[#ff7675]/20 text-[#ff7675]';
    case 'At Risk': return 'bg-[#fff8e6] dark:bg-[#f39c12]/20 text-[#f39c12]';
    default: return 'bg-[#f1f3f8] dark:bg-dark-border text-[#8a8fa8] dark:text-dark-muted';
  }
}

export function getProgressColor(progress) {
  if (progress >= 90) return BRAND_DARK;
  if (progress >= 70) return BRAND_MID;
  if (progress >= 50) return '#f39c12';
  return '#ff7675';
}

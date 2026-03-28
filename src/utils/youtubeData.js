import { Eye, Clock, Users, ThumbsUp } from 'lucide-react';

export const channelStats = [
  { title: 'Total Views', value: '1.2M', change: '+12.5%', icon: Eye, positive: true },
  { title: 'Watch Time', value: '45.2K hrs', change: '+8.3%', icon: Clock, positive: true },
  { title: 'Subscribers', value: '24,847', change: '+5.2%', icon: Users, positive: true },
  { title: 'Engagement', value: '4.8%', change: '-2.1%', icon: ThumbsUp, positive: false },
];

export const recentVideos = [
  { title: 'Getting Started with React 19', views: '125K', likes: '8.2K', comments: '342', duration: '12:45' },
  { title: 'Advanced TypeScript Patterns', views: '89K', likes: '5.1K', comments: '198', duration: '18:30' },
  { title: 'Building a Full-Stack App', views: '203K', likes: '12.4K', comments: '567', duration: '45:20' },
  { title: 'CSS Grid vs Flexbox', views: '156K', likes: '9.8K', comments: '423', duration: '22:15' },
];

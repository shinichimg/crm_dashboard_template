export const DASHBOARD_STATS = [
  {
    label: 'Total Customers',
    value: '2,847',
    trend: 12.5,
    icon: 'Users',
    bgColor: 'bg-primary/10',
    iconColor: 'text-primary'
  },
  {
    label: 'Monthly Revenue',
    value: '$847K',
    trend: 8.2,
    icon: 'DollarSign',
    bgColor: 'bg-success/10',
    iconColor: 'text-success'
  },
  {
    label: 'Conversion Rate',
    value: '24.8%',
    trend: 3.1,
    icon: 'TrendingUp',
    bgColor: 'bg-warning/10',
    iconColor: 'text-warning'
  },
  {
    label: 'Active Deals',
    value: '156',
    trend: -2.4,
    icon: 'Target',
    bgColor: 'bg-blue-100',
    iconColor: 'text-blue-600'
  }
];

export const PIPELINE_DATA = [
  { stage: 'Prospecting', value: 125000, deals: 24 },
  { stage: 'Qualification', value: 89000, deals: 18 },
  { stage: 'Proposal', value: 156000, deals: 12 },
  { stage: 'Negotiation', value: 78000, deals: 8 },
  { stage: 'Closed Won', value: 234000, deals: 15 }
];

export const TOP_CUSTOMERS = [
  {
    name: 'Sarah Johnson',
    email: 'sarah.johnson@techcorp.com',
    company: 'TechCorp Solutions',
    revenue: 125000,
    status: 'Active',
    lastContact: '2 days ago',
    avatar: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop&crop=face'
  },
  {
    name: 'Michael Chen',
    email: 'michael.chen@innovate.io',
    company: 'Innovate Labs',
    revenue: 89000,
    status: 'Prospect',
    lastContact: '1 week ago',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face'
  },
  {
    name: 'Emily Rodriguez',
    email: 'emily.r@globaltech.com',
    company: 'Global Tech Inc',
    revenue: 156000,
    status: 'Active',
    lastContact: '3 days ago',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face'
  },
  {
    name: 'David Kim',
    email: 'david.kim@startupx.com',
    company: 'StartupX',
    revenue: 67000,
    status: 'Inactive',
    lastContact: '2 weeks ago',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face'
  },
  {
    name: 'Lisa Thompson',
    email: 'lisa.t@enterprise.com',
    company: 'Enterprise Solutions',
    revenue: 198000,
    status: 'Active',
    lastContact: '1 day ago',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&h=150&fit=crop&crop=face'
  }
];

export const OPPORTUNITIES = [
  {
    title: 'Enterprise Software License',
    company: 'TechCorp Solutions',
    value: 125000,
    stage: 'Proposal',
    probability: 75,
    closeDate: 'Dec 15, 2024',
    priority: 'High'
  },
  {
    title: 'Cloud Migration Project',
    company: 'Global Tech Inc',
    value: 89000,
    stage: 'Negotiation',
    probability: 60,
    closeDate: 'Jan 10, 2025',
    priority: 'Medium'
  },
  {
    title: 'Security Audit Services',
    company: 'Innovate Labs',
    value: 45000,
    stage: 'Qualified',
    probability: 40,
    closeDate: 'Dec 30, 2024',
    priority: 'Low'
  },
  {
    title: 'Custom Development',
    company: 'StartupX',
    value: 67000,
    stage: 'Discovery',
    probability: 25,
    closeDate: 'Feb 5, 2025',
    priority: 'Medium'
  }
];

export const RECENT_ACTIVITIES = [
  {
    type: 'call',
    description: 'Follow-up call completed',
    customer: 'Sarah Johnson - TechCorp',
    time: '2 hours ago'
  },
  {
    type: 'email',
    description: 'Proposal sent successfully',
    customer: 'Michael Chen - Innovate Labs',
    time: '4 hours ago'
  },
  {
    type: 'meeting',
    description: 'Demo meeting scheduled',
    customer: 'Emily Rodriguez - Global Tech',
    time: '1 day ago'
  },
  {
    type: 'call',
    description: 'Discovery call completed',
    customer: 'David Kim - StartupX',
    time: '2 days ago'
  },
  {
    type: 'email',
    description: 'Contract terms discussed',
    customer: 'Lisa Thompson - Enterprise',
    time: '3 days ago'
  }
];

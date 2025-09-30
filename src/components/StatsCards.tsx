import { Users, TrendingUp, DollarSign, Target } from 'lucide-react';
import { DASHBOARD_STATS } from '../constants/dashboardData';

export default function StatsCards() {
  const iconMap = {
    Users,
    TrendingUp,
    DollarSign,
    Target
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {DASHBOARD_STATS.map((stat, index) => {
        const IconComponent = iconMap[stat.icon as keyof typeof iconMap];
        
        return (
          <div 
            key={index} 
            className="bg-surface p-6 rounded-xl border border-border hover:shadow-card transition-shadow"
          >
            <div className="flex items-center justify-between mb-4">
              <div className="p-2 bg-accent rounded-lg">
                <IconComponent className="w-5 h-5 text-primary" />
              </div>
              <div className={`flex items-center px-2 py-1 rounded-md text-xs font-medium ${
                stat.trend > 0 
                  ? 'bg-success/10 text-success' 
                  : 'bg-error/10 text-error'
              }`}>
                <TrendingUp className={`w-3 h-3 mr-1 ${stat.trend < 0 ? 'rotate-180' : ''}`} />
                {stat.trend > 0 ? '+' : ''}{stat.trend}%
              </div>
            </div>
            <div>
              <p className="text-2xl font-semibold text-text mb-1">{stat.value}</p>
              <p className="text-sm text-textSecondary">{stat.label}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
}

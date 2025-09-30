import { Activity, Clock, Phone, Mail, Calendar } from 'lucide-react';
import { RECENT_ACTIVITIES } from '../constants/dashboardData';

export default function ActivitiesPanel() {
  const getActivityIcon = (type: string) => {
    switch (type.toLowerCase()) {
      case 'call': return <Phone className="w-4 h-4" />;
      case 'email': return <Mail className="w-4 h-4" />;
      case 'meeting': return <Calendar className="w-4 h-4" />;
      default: return <Activity className="w-4 h-4" />;
    }
  };

  const getActivityColor = (type: string) => {
    switch (type.toLowerCase()) {
      case 'call': return 'bg-indigo/10 text-indigo';
      case 'email': return 'bg-success/10 text-success';
      case 'meeting': return 'bg-warning/10 text-warning';
      default: return 'bg-accent text-textSecondary';
    }
  };

  return (
    <div className="bg-surface p-6 rounded-xl border border-border">
      <div className="flex items-center space-x-3 mb-6">
        <div className="p-2 bg-accent rounded-lg">
          <Activity className="w-5 h-5 text-primary" />
        </div>
        <div>
          <h3 className="text-lg font-semibold text-text">Recent Activities</h3>
          <p className="text-sm text-textSecondary">Latest interactions</p>
        </div>
      </div>
      
      <div className="space-y-3">
        {RECENT_ACTIVITIES.map((activity, index) => (
          <div 
            key={index} 
            className="flex items-start space-x-3 p-3 hover:bg-accent/50 rounded-lg transition-colors"
          >
            <div className={`p-2 rounded-lg ${getActivityColor(activity.type)}`}>
              {getActivityIcon(activity.type)}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-text">{activity.description}</p>
              <p className="text-sm text-textSecondary">{activity.customer}</p>
              <div className="flex items-center mt-1">
                <Clock className="w-3 h-3 text-textSecondary mr-1" />
                <p className="text-xs text-textSecondary">{activity.time}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
      
      <button 
        className="w-full mt-4 py-2 text-sm font-medium text-primary hover:bg-accent rounded-lg transition-colors"
        data-name="view-all-activities-button"
        data-description="View all customer activities"
      >
        View All Activities
      </button>
    </div>
  );
}

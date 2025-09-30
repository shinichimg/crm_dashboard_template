import { Target, Clock, DollarSign } from 'lucide-react';
import { OPPORTUNITIES } from '../constants/dashboardData';

export default function OpportunitiesPanel() {
  const getStageColor = (stage: string) => {
    switch (stage.toLowerCase()) {
      case 'qualified': return 'bg-success/10 text-success';
      case 'proposal': return 'bg-warning/10 text-warning';
      case 'negotiation': return 'bg-primary/10 text-primary';
      case 'discovery': return 'bg-purple/10 text-purple';
      default: return 'bg-accent text-textSecondary';
    }
  };

  return (
    <div className="bg-surface p-6 rounded-xl border border-border">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-3">
          <div className="p-2 bg-accent rounded-lg">
            <Target className="w-5 h-5 text-primary" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-text">Opportunities</h3>
            <p className="text-sm text-textSecondary">Active sales opportunities</p>
          </div>
        </div>
        <button 
          className="px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors text-sm font-medium"
          data-name="add-opportunity-button"
          data-description="Add new sales opportunity"
        >
          Add Opportunity
        </button>
      </div>
      
      <div className="space-y-4">
        {OPPORTUNITIES.map((opportunity, index) => (
          <div 
            key={index} 
            className="p-4 border border-border rounded-lg hover:shadow-card transition-shadow"
          >
            <div className="flex items-start justify-between mb-3">
              <div>
                <h4 className="font-medium text-text mb-1">{opportunity.title}</h4>
                <p className="text-sm text-textSecondary">{opportunity.company}</p>
              </div>
              <div className="text-right">
                <p className="text-lg font-semibold text-text">${opportunity.value.toLocaleString()}</p>
                <p className="text-sm text-textSecondary">{opportunity.priority} Priority</p>
              </div>
            </div>
            
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <span className={`px-2 py-1 rounded-md text-xs font-medium ${getStageColor(opportunity.stage)}`}>
                  {opportunity.stage}
                </span>
                <div className="flex items-center space-x-1 text-textSecondary">
                  <Clock className="w-4 h-4" />
                  <span className="text-sm">{opportunity.closeDate}</span>
                </div>
              </div>
              
              <div className="flex items-center space-x-2">
                <div className="w-20 bg-accent rounded-full h-2">
                  <div 
                    className="bg-primary h-2 rounded-full transition-all duration-500"
                    style={{ width: `${opportunity.probability}%` }}
                  />
                </div>
                <span className="text-sm font-medium text-text">{opportunity.probability}%</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

import { BarChart3, DollarSign } from 'lucide-react';
import { PIPELINE_DATA } from '../constants/dashboardData';

export default function SalesPipelineChart() {
  const maxValue = Math.max(...PIPELINE_DATA.map(item => item.value));
  const totalValue = PIPELINE_DATA.reduce((sum, stage) => sum + stage.value, 0);
  
  return (
    <div className="bg-surface p-6 rounded-xl border border-border">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-3">
          <div className="p-2 bg-accent rounded-lg">
            <BarChart3 className="w-5 h-5 text-primary" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-text">Sales Pipeline</h3>
            <p className="text-sm text-textSecondary">Revenue by stage</p>
          </div>
        </div>
        <div className="text-right">
          <p className="text-sm text-textSecondary">Total Pipeline</p>
          <p className="text-xl font-semibold text-text">${totalValue.toLocaleString()}</p>
        </div>
      </div>
      
      <div className="space-y-4">
        {PIPELINE_DATA.map((stage, index) => (
          <div key={index}>
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-text">{stage.stage}</span>
              <div className="text-right">
                <span className="text-sm font-semibold text-text">${stage.value.toLocaleString()}</span>
                <span className="text-xs text-textSecondary ml-2">({stage.deals} deals)</span>
              </div>
            </div>
            <div className="w-full bg-accent rounded-full h-2">
              <div 
                className="bg-primary h-2 rounded-full transition-all duration-500"
                style={{ width: `${(stage.value / maxValue) * 100}%` }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

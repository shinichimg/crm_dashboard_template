import { useState } from 'react';
import { Users, TrendingUp, DollarSign, Target, Phone, Mail, UserPlus } from 'lucide-react';
import Header from './Header';
import StatsCards from './StatsCards';
import SalesPipelineChart from './SalesPipelineChart';
import CustomerTable from './CustomerTable';
import OpportunitiesPanel from './OpportunitiesPanel';
import ActivitiesPanel from './ActivitiesPanel';
import QuickActions from './QuickActions';

export default function CRMDashboard() {
  const [selectedCustomer, setSelectedCustomer] = useState(null);

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="max-w-7xl mx-auto px-6 py-8">
        {/* Stats Overview */}
        <StatsCards />
        
        {/* Main Dashboard Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mt-8">
          {/* Left Column - Sales Pipeline, Opportunities & Customers */}
          <div className="lg:col-span-2 space-y-8">
            <SalesPipelineChart />
            <OpportunitiesPanel />
            {/* Customer Table moved here under Opportunities */}
            <CustomerTable onSelectCustomer={setSelectedCustomer} />
          </div>
          
          {/* Right Column - Quick Actions & Activities */}
          <div className="space-y-8">
            <QuickActions />
            <ActivitiesPanel />
          </div>
        </div>
      </main>
    </div>
  );
}

import { useState } from 'react';
import { Search, Filter, MoreHorizontal, Mail, Phone, Eye } from 'lucide-react';
import { TOP_CUSTOMERS } from '../constants/dashboardData';

interface CustomerTableProps {
  onSelectCustomer: (customer: any) => void;
}

export default function CustomerTable({ onSelectCustomer }: CustomerTableProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');

  const filteredCustomers = TOP_CUSTOMERS.filter(customer => {
    const matchesSearch = customer.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         customer.company.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = filterStatus === 'all' || customer.status.toLowerCase() === filterStatus;
    return matchesSearch && matchesFilter;
  });

  const getStatusColor = (status: string) => {
    switch (status.toLowerCase()) {
      case 'active': return 'bg-success/10 text-success';
      case 'prospect': return 'bg-warning/10 text-warning';
      case 'inactive': return 'bg-error/10 text-error';
      default: return 'bg-accent text-textSecondary';
    }
  };

  return (
    <div className="bg-surface rounded-xl border border-border overflow-hidden">
      <div className="p-6 border-b border-border">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-lg font-semibold text-text">Customers</h3>
            <p className="text-sm text-textSecondary">Manage customer relationships</p>
          </div>
          
          <div className="flex items-center space-x-3">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-[50%] w-4 h-4 text-textSecondary" />
              <input
                type="text"
                placeholder="Search customers..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 pr-4 py-2 w-64 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary bg-surface"
                data-name="customer-search"
                data-description="Search for customers by name or company"
              />
            </div>
            
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="px-3 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary bg-surface"
              data-name="status-filter"
              data-description="Filter customers by status"
            >
              <option value="all">All Status</option>
              <option value="active">Active</option>
              <option value="prospect">Prospect</option>
              <option value="inactive">Inactive</option>
            </select>
          </div>
        </div>
      </div>
      
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-accent/50">
            <tr>
              <th className="text-left py-3 px-6 text-sm font-medium text-text">Customer</th>
              <th className="text-left py-3 px-6 text-sm font-medium text-text">Company</th>
              <th className="text-left py-3 px-6 text-sm font-medium text-text">Revenue</th>
              <th className="text-left py-3 px-6 text-sm font-medium text-text">Status</th>
              <th className="text-left py-3 px-6 text-sm font-medium text-text">Last Contact</th>
              <th className="text-right py-3 px-6 text-sm font-medium text-text">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredCustomers.map((customer, index) => (
              <tr key={index} className="border-b border-border hover:bg-accent/30 transition-colors">
                <td className="py-4 px-6">
                  <div className="flex items-center space-x-3">
                    <img
                      src={customer.avatar}
                      alt={customer.name}
                      className="w-10 h-10 rounded-lg object-cover"
                    />
                    <div>
                      <p className="font-medium text-text">{customer.name}</p>
                      <p className="text-sm text-textSecondary">{customer.email}</p>
                    </div>
                  </div>
                </td>
                <td className="py-4 px-6">
                  <span className="text-text">{customer.company}</span>
                </td>
                <td className="py-4 px-6">
                  <span className="font-semibold text-text">${customer.revenue.toLocaleString()}</span>
                </td>
                <td className="py-4 px-6">
                  <span className={`px-2 py-1 rounded-md text-xs font-medium ${getStatusColor(customer.status)}`}>
                    {customer.status}
                  </span>
                </td>
                <td className="py-4 px-6">
                  <span className="text-textSecondary">{customer.lastContact}</span>
                </td>
                <td className="py-4 px-6">
                  <div className="flex items-center justify-end space-x-1">
                    <button 
                      className="p-2 text-textSecondary hover:text-primary hover:bg-accent rounded-lg transition-colors"
                      data-name="view-customer-button"
                      data-description="View customer details"
                      onClick={() => onSelectCustomer(customer)}
                    >
                      <Eye className="w-4 h-4" />
                    </button>
                    <button 
                      className="p-2 text-textSecondary hover:text-primary hover:bg-accent rounded-lg transition-colors"
                      data-name="email-customer-button"
                      data-description="Send email to customer"
                    >
                      <Mail className="w-4 h-4" />
                    </button>
                    <button 
                      className="p-2 text-textSecondary hover:text-primary hover:bg-accent rounded-lg transition-colors"
                      data-name="call-customer-button"
                      data-description="Call customer"
                    >
                      <Phone className="w-4 h-4" />
                    </button>
                    <button 
                      className="p-2 text-textSecondary hover:text-primary hover:bg-accent rounded-lg transition-colors"
                      data-name="customer-menu-button"
                      data-description="More customer actions"
                    >
                      <MoreHorizontal className="w-4 h-4" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

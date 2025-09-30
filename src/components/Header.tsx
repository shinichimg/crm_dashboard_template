import { Search, Bell, Settings, User } from 'lucide-react';

export default function Header() {
  return (
    <header className="bg-surface border-b border-border sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Logo & Title */}
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
              <User className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-semibold text-text">CRM Dashboard</h1>
              <p className="text-sm text-textSecondary">Customer Management</p>
            </div>
          </div>
          
          {/* Search & Actions */}
          <div className="flex items-center space-x-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-[50%] w-4 h-4 text-textSecondary" />
              <input
                type="text"
                placeholder="Search..."
                className="pl-10 pr-4 py-2 w-80 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary bg-surface"
                data-name="search-input"
                data-description="Search for customers, deals, and other CRM data"
              />
            </div>
            
            <div className="flex items-center space-x-2">
              <button 
                className="relative p-2 text-textSecondary hover:text-primary hover:bg-accent rounded-lg transition-colors"
                data-name="notifications-button"
                data-description="View notifications and alerts"
              >
                <Bell className="w-5 h-5" />
                <span className="absolute -top-1 -right-1 w-2 h-2 bg-error rounded-full"></span>
              </button>
              
              <button 
                className="p-2 text-textSecondary hover:text-primary hover:bg-accent rounded-lg transition-colors"
                data-name="settings-button"
                data-description="Access dashboard settings"
              >
                <Settings className="w-5 h-5" />
              </button>
              
              <div className="flex items-center space-x-3 ml-4 pl-4 border-l border-border">
                <div className="text-right">
                  <p className="text-sm font-medium text-text">John Doe</p>
                  <p className="text-xs text-textSecondary">Sales Manager</p>
                </div>
                <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                  <span className="text-sm font-medium text-white">JD</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}

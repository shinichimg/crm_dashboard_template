import { UserPlus, Phone, Mail, Calendar, FileText, Users, List, CheckSquare } from 'lucide-react';

export default function QuickActions() {
  const actions = [
    {
      icon: UserPlus,
      label: 'Add Lead',
      color: 'bg-white text-black hover:bg-gray-50 border border-border',
      dataName: 'add-lead-button'
    },
    {
      icon: Phone,
      label: 'Make Call',
      color: 'bg-white text-black hover:bg-gray-50 border border-border',
      dataName: 'make-call-button'
    },
    {
      icon: Mail,
      label: 'Send Email',
      color: 'bg-white text-black hover:bg-gray-50 border border-border',
      dataName: 'send-email-button'
    },
    {
      icon: Calendar,
      label: 'Schedule',
      color: 'bg-white text-black hover:bg-gray-50 border border-border',
      dataName: 'schedule-meeting-button'
    },
    {
      icon: FileText,
      label: 'Create Quote',
      color: 'bg-white text-black hover:bg-gray-50 border border-border',
      dataName: 'create-quote-button'
    },
    {
      icon: Users,
      label: 'Team Meeting',
      color: 'bg-white text-black hover:bg-gray-50 border border-border',
      dataName: 'team-meeting-button'
    }
  ];

  const quickLists = [
    {
      icon: List,
      title: 'Today\'s Tasks',
      count: 8,
      items: [
        'Follow up with Johnson Corp',
        'Prepare Q4 presentation',
        'Review contract terms',
        'Update CRM records'
      ]
    },
    {
      icon: CheckSquare,
      title: 'Completed',
      count: 12,
      items: [
        'Called ABC Industries',
        'Sent proposal to TechStart',
        'Updated lead status',
        'Scheduled demo meeting'
      ]
    }
  ];

  return (
    <div className="bg-surface p-6 rounded-xl border border-border">
      <div className="mb-6">
        <h3 className="text-lg font-semibold text-text mb-1">Quick Actions</h3>
        <p className="text-sm text-textSecondary">Common tasks and workflows</p>
      </div>
      
      <div className="grid grid-cols-2 gap-3 mb-6">
        {actions.map((action, index) => (
          <button
            key={index}
            className={`p-4 rounded-lg transition-colors ${action.color} group`}
            data-name={action.dataName}
            data-description={`${action.label} action`}
          >
            <div className="flex flex-col items-center space-y-2">
              <action.icon className="w-5 h-5" />
              <span className="text-sm font-medium">{action.label}</span>
            </div>
          </button>
        ))}
      </div>

      {/* Quick Lists Section */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-4">
          <h4 className="text-sm font-medium text-text">Quick Lists</h4>
          <button 
            className="text-xs text-primary hover:text-primary/80 font-medium"
            data-name="manage-lists-button"
            data-description="Manage quick lists and tasks"
          >
            Manage
          </button>
        </div>
        
        <div className="grid grid-cols-1 gap-3">
          {quickLists.map((list, index) => (
            <div key={index} className="border border-border rounded-lg p-4 hover:bg-accent/30 transition-colors">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center space-x-2">
                  <div className="p-1.5 bg-textSecondary/10 rounded-md">
                    <list.icon className="w-4 h-4 text-textSecondary" />
                  </div>
                  <span className="text-sm font-medium text-textSecondary">{list.title}</span>
                </div>
                <span className="text-xs bg-primary/10 text-primary px-2 py-1 rounded-md font-medium">
                  {list.count}
                </span>
              </div>
              
              <div className="space-y-2">
                {list.items.slice(0, 3).map((item, itemIndex) => (
                  <div key={itemIndex} className="flex items-center space-x-2">
                    <div className="w-1.5 h-1.5 bg-textSecondary rounded-full flex-shrink-0" />
                    <span className="text-xs text-textSecondary truncate">{item}</span>
                  </div>
                ))}
                {list.items.length > 3 && (
                  <button 
                    className="text-xs text-primary hover:text-primary/80 font-medium"
                    data-name={`view-all-${list.title.toLowerCase().replace(' ', '-')}-button`}
                    data-description={`View all items in ${list.title}`}
                  >
                    +{list.items.length - 3} more
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
      
      <div className="pt-4 border-t border-border">
        <h4 className="text-sm font-medium text-text mb-4">Today's Progress</h4>
        
        <div className="space-y-4">
          <div>
            <div className="flex justify-between items-center mb-2">
              <span className="text-sm text-text">Calls</span>
              <span className="text-sm font-medium text-text">8/12</span>
            </div>
            <div className="w-full bg-accent rounded-full h-2">
              <div className="bg-success h-2 rounded-full" style={{ width: '67%' }} />
            </div>
          </div>
          
          <div>
            <div className="flex justify-between items-center mb-2">
              <span className="text-sm text-text">Emails</span>
              <span className="text-sm font-medium text-text">15/20</span>
            </div>
            <div className="w-full bg-accent rounded-full h-2">
              <div className="bg-primary h-2 rounded-full" style={{ width: '75%' }} />
            </div>
          </div>
          
          <div>
            <div className="flex justify-between items-center mb-2">
              <span className="text-sm text-text">Meetings</span>
              <span className="text-sm font-medium text-text">3/5</span>
            </div>
            <div className="w-full bg-accent rounded-full h-2">
              <div className="bg-warning h-2 rounded-full" style={{ width: '60%' }} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

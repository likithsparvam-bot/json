import React from 'react';
import Icon from '@/components/ui/AppIcon';
import AppImage from '@/components/ui/AppImage';

interface Activity {
  id: string;
  type: 'document' | 'meeting' | 'milestone' | 'message' | 'approval';
  title: string;
  description: string;
  timestamp: string;
  user: {
    name: string;
    avatar: string;
    alt: string;
  };
  metadata?: {
    documentName?: string;
    meetingDuration?: string;
    milestoneName?: string;
    messageCount?: number;
  };
}

interface RecentActivityProps {
  activities: Activity[];
}

const RecentActivity = ({ activities }: RecentActivityProps) => {
  const getActivityIcon = (type: string) => {
    switch (type) {
      case 'document':
        return 'DocumentTextIcon';
      case 'meeting':
        return 'VideoCameraIcon';
      case 'milestone':
        return 'FlagIcon';
      case 'message':
        return 'ChatBubbleLeftIcon';
      case 'approval':
        return 'CheckBadgeIcon';
      default:
        return 'BellIcon';
    }
  };

  const getActivityColor = (type: string) => {
    switch (type) {
      case 'document':
        return 'bg-blue-500';
      case 'meeting':
        return 'bg-green-500';
      case 'milestone':
        return 'bg-brand-primary';
      case 'message':
        return 'bg-purple-500';
      case 'approval':
        return 'bg-success';
      default:
        return 'bg-muted';
    }
  };

  return (
    <div className="bg-card border border-border rounded-xl p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-foreground">Recent Activity</h3>
        <button className="text-brand-primary hover:text-brand-primary/80 text-sm font-medium transition-colors duration-300">
          View All
        </button>
      </div>
      
      <div className="space-y-4 max-h-96 overflow-y-auto">
        {activities.map((activity, index) => (
          <div key={activity.id} className="relative">
            {index !== activities.length - 1 && (
              <div className="absolute left-6 top-12 w-0.5 h-16 bg-border"></div>
            )}
            
            <div className="flex items-start space-x-4">
              <div className={`p-2 rounded-full ${getActivityColor(activity.type)}`}>
                <Icon 
                  name={getActivityIcon(activity.type) as any} 
                  size={16} 
                  className="text-white"
                />
              </div>
              
              <div className="flex-1 min-w-0">
                <div className="flex items-center space-x-3 mb-2">
                  <div className="w-8 h-8 rounded-full overflow-hidden">
                    <AppImage
                      src={activity.user.avatar}
                      alt={activity.user.alt}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="text-sm font-medium text-foreground truncate">
                      {activity.title}
                    </h4>
                    <p className="text-xs text-muted-foreground">
                      {activity.user.name} • {activity.timestamp}
                    </p>
                  </div>
                </div>
                
                <p className="text-sm text-muted-foreground mb-2">
                  {activity.description}
                </p>
                
                {activity.metadata && (
                  <div className="flex items-center space-x-4 text-xs text-muted-foreground">
                    {activity.metadata.documentName && (
                      <span className="flex items-center space-x-1">
                        <Icon name="DocumentIcon" size={12} />
                        <span>{activity.metadata.documentName}</span>
                      </span>
                    )}
                    {activity.metadata.meetingDuration && (
                      <span className="flex items-center space-x-1">
                        <Icon name="ClockIcon" size={12} />
                        <span>{activity.metadata.meetingDuration}</span>
                      </span>
                    )}
                    {activity.metadata.messageCount && (
                      <span className="flex items-center space-x-1">
                        <Icon name="ChatBubbleLeftIcon" size={12} />
                        <span>{activity.metadata.messageCount} messages</span>
                      </span>
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default RecentActivity;
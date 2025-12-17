import React from 'react';
import Icon from '@/components/ui/AppIcon';

interface StatItem {
  id: string;
  title: string;
  value: string;
  change: string;
  changeType: 'increase' | 'decrease' | 'neutral';
  icon: string;
  color: string;
}

interface DashboardStatsProps {
  stats: StatItem[];
}

const DashboardStats = ({ stats }: DashboardStatsProps) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {stats.map((stat) => (
        <div
          key={stat.id}
          className="bg-card border border-border rounded-xl p-6 hover:shadow-brand transition-all duration-300 hover-lift"
        >
          <div className="flex items-center justify-between mb-4">
            <div className={`p-3 rounded-lg ${stat.color}`}>
              <Icon 
                name={stat.icon as any} 
                size={24} 
                className="text-white" 
              />
            </div>
            <div className={`flex items-center space-x-1 text-sm font-medium ${
              stat.changeType === 'increase' ?'text-success' 
                : stat.changeType === 'decrease' ?'text-destructive' :'text-muted-foreground'
            }`}>
              <Icon 
                name={
                  stat.changeType === 'increase' ?'ArrowUpIcon' 
                    : stat.changeType === 'decrease' ?'ArrowDownIcon' :'MinusIcon'
                } 
                size={16} 
              />
              <span>{stat.change}</span>
            </div>
          </div>
          <div>
            <h3 className="text-2xl font-bold text-foreground mb-1">{stat.value}</h3>
            <p className="text-sm text-muted-foreground">{stat.title}</p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default DashboardStats;
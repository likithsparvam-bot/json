import React from 'react';
import Icon from '@/components/ui/AppIcon';

interface Milestone {
  id: string;
  title: string;
  description: string;
  status: 'completed' | 'in-progress' | 'pending' | 'overdue';
  dueDate: string;
  assignee: string;
  progress: number;
}

interface ProjectMilestonesProps {
  milestones: Milestone[];
}

const ProjectMilestones = ({ milestones }: ProjectMilestonesProps) => {
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed':
        return 'text-success bg-success/10 border-success/20';
      case 'in-progress':
        return 'text-brand-primary bg-brand-primary/10 border-brand-primary/20';
      case 'pending':
        return 'text-muted-foreground bg-muted/50 border-border';
      case 'overdue':
        return 'text-destructive bg-destructive/10 border-destructive/20';
      default:
        return 'text-muted-foreground bg-muted/50 border-border';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'completed':
        return 'CheckCircleIcon';
      case 'in-progress':
        return 'ClockIcon';
      case 'pending':
        return 'PauseCircleIcon';
      case 'overdue':
        return 'ExclamationTriangleIcon';
      default:
        return 'QuestionMarkCircleIcon';
    }
  };

  return (
    <div className="bg-card border border-border rounded-xl p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-foreground">Project Milestones</h3>
        <button className="text-brand-primary hover:text-brand-primary/80 text-sm font-medium transition-colors duration-300">
          View All
        </button>
      </div>
      
      <div className="space-y-4">
        {milestones.map((milestone, index) => (
          <div key={milestone.id} className="relative">
            {index !== milestones.length - 1 && (
              <div className="absolute left-6 top-12 w-0.5 h-16 bg-border"></div>
            )}
            
            <div className="flex items-start space-x-4">
              <div className={`p-2 rounded-full border ${getStatusColor(milestone.status)}`}>
                <Icon 
                  name={getStatusIcon(milestone.status) as any} 
                  size={16} 
                />
              </div>
              
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between mb-2">
                  <h4 className="text-sm font-medium text-foreground truncate">
                    {milestone.title}
                  </h4>
                  <span className="text-xs text-muted-foreground ml-2">
                    {milestone.dueDate}
                  </span>
                </div>
                
                <p className="text-sm text-muted-foreground mb-3">
                  {milestone.description}
                </p>
                
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <div className="w-24 h-2 bg-muted rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-brand-primary rounded-full transition-all duration-300"
                        style={{ width: `${milestone.progress}%` }}
                      ></div>
                    </div>
                    <span className="text-xs text-muted-foreground">
                      {milestone.progress}%
                    </span>
                  </div>
                  
                  <span className="text-xs text-muted-foreground">
                    {milestone.assignee}
                  </span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProjectMilestones;
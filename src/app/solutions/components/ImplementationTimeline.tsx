import React from 'react';
import Icon from '@/components/ui/AppIcon';

interface TimelinePhase {
  id: string;
  title: string;
  description: string;
  duration: string;
  deliverables: string[];
  icon: string;
}

interface ImplementationTimelineProps {
  phases: TimelinePhase[];
}

const ImplementationTimeline = ({ phases }: ImplementationTimelineProps) => {
  return (
    <div className="bg-card border border-border rounded-xl p-6">
      <div className="mb-6">
        <h3 className="text-xl font-bold text-foreground mb-2">Implementation Timeline</h3>
        <p className="text-muted-foreground">Structured approach to solution deployment</p>
      </div>

      <div className="space-y-6">
        {phases.map((phase, index) => (
          <div key={phase.id} className="relative">
            {/* Timeline Line */}
            {index < phases.length - 1 && (
              <div className="absolute left-6 top-12 w-0.5 h-20 bg-border"></div>
            )}
            
            <div className="flex space-x-4">
              {/* Icon */}
              <div className="flex-shrink-0 w-12 h-12 bg-brand-gradient rounded-full flex items-center justify-center shadow-brand">
                <Icon name={phase.icon as any} size={20} className="text-white" />
              </div>

              {/* Content */}
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between mb-2">
                  <h4 className="text-lg font-semibold text-foreground">{phase.title}</h4>
                  <span className="text-sm font-medium text-brand-primary bg-brand-primary/10 px-3 py-1 rounded-full">
                    {phase.duration}
                  </span>
                </div>
                
                <p className="text-muted-foreground mb-4">{phase.description}</p>
                
                <div className="space-y-2">
                  <h5 className="text-sm font-semibold text-foreground">Key Deliverables:</h5>
                  <ul className="space-y-1">
                    {phase.deliverables.map((deliverable, idx) => (
                      <li key={idx} className="flex items-center space-x-2 text-sm text-muted-foreground">
                        <Icon name="CheckCircleIcon" size={16} className="text-brand-primary flex-shrink-0" />
                        <span>{deliverable}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-8 p-4 bg-muted/30 rounded-lg">
        <div className="flex items-center space-x-3">
          <Icon name="InformationCircleIcon" size={20} className="text-brand-primary flex-shrink-0" />
          <div>
            <p className="text-sm font-medium text-foreground">Timeline Flexibility</p>
            <p className="text-xs text-muted-foreground">
              Timelines can be adjusted based on your specific requirements and resource availability.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ImplementationTimeline;
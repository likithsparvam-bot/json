'use client';

import React, { useState } from 'react';
import Icon from '@/components/ui/AppIcon';

interface CollaborationTool {
  id: string;
  name: string;
  description: string;
  icon: string;
  status: 'active' | 'inactive' | 'scheduled';
  participants: number;
  lastUsed: string;
  color: string;
}

interface CollaborationToolsProps {
  tools: CollaborationTool[];
}

const CollaborationTools = ({ tools }: CollaborationToolsProps) => {
  const [activeTab, setActiveTab] = useState('all');

  const filteredTools = tools.filter(tool => {
    if (activeTab === 'all') return true;
    return tool.status === activeTab;
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active':
        return 'text-success bg-success/10 border-success/20';
      case 'inactive':
        return 'text-muted-foreground bg-muted/50 border-border';
      case 'scheduled':
        return 'text-brand-primary bg-brand-primary/10 border-brand-primary/20';
      default:
        return 'text-muted-foreground bg-muted/50 border-border';
    }
  };

  const tabs = [
    { id: 'all', label: 'All Tools', count: tools.length },
    { id: 'active', label: 'Active', count: tools.filter(t => t.status === 'active').length },
    { id: 'scheduled', label: 'Scheduled', count: tools.filter(t => t.status === 'scheduled').length },
  ];

  return (
    <div className="bg-card border border-border rounded-xl p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-foreground">Collaboration Tools</h3>
       
      </div>

      {/* Tabs */}
      <div className="flex space-x-1 mb-6 bg-muted/30 rounded-lg p-1">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex-1 px-3 py-2 text-sm font-medium rounded-md transition-all duration-300 ${
              activeTab === tab.id
                ? 'bg-background text-foreground shadow-sm'
                : 'text-muted-foreground hover:text-foreground'
            }`}
          >
            {tab.label} ({tab.count})
          </button>
        ))}
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filteredTools.map((tool) => (
          <div
            key={tool.id}
            className="p-4 bg-muted/30 rounded-lg hover:bg-muted/50 transition-all duration-300 hover-lift group cursor-pointer"
          >
            <div className="flex items-start justify-between mb-3">
              <div className={`p-3 rounded-lg ${tool.color}`}>
                <Icon 
                  name={tool.icon as any} 
                  size={24} 
                  className="text-white"
                />
              </div>
              <span className={`px-2 py-1 text-xs font-medium rounded-full border ${getStatusColor(tool.status)}`}>
                {tool.status}
              </span>
            </div>
            
            <h4 className="text-sm font-semibold text-foreground mb-2">
              {tool.name}
            </h4>
            <p className="text-xs text-muted-foreground mb-3 line-clamp-2">
              {tool.description}
            </p>
            
            <div className="flex items-center justify-between text-xs text-muted-foreground">
              <div className="flex items-center space-x-1">
                <Icon name="UsersIcon" size={12} />
                <span>{tool.participants} participants</span>
              </div>
              <span>Last used {tool.lastUsed}</span>
            </div>
            
            <div className="mt-3 pt-3 border-t border-border opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <div className="flex items-center space-x-2">
                
                <button className="p-2 text-muted-foreground hover:text-foreground transition-colors duration-300">
                  <Icon name="Cog6ToothIcon" size={14} />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CollaborationTools;
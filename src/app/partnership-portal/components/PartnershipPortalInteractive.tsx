'use client';

import React, { useState, useEffect } from 'react';
import DashboardStats from './DashboardStats';
import ProjectMilestones from './ProjectMilestones';
import RecentActivity from './RecentActivity';
import DocumentLibrary from './DocumentLibrary';
import CollaborationTools from './CollaborationTools';
import QuickActions from './QuickActions';
import Icon from '@/components/ui/AppIcon';

const PartnershipPortalInteractive = () => {
  const [isHydrated, setIsHydrated] = useState(false);
  const [activeView, setActiveView] = useState('dashboard');

  useEffect(() => {
    setIsHydrated(true);
  }, []);

  if (!isHydrated) {
    return (
      <div className="min-h-screen bg-background">
        <div className="animate-pulse space-y-6 p-6">
          <div className="h-8 bg-muted rounded w-1/4"></div>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {[...Array(4)].map((_, i) =>
            <div key={i} className="h-32 bg-muted rounded-xl"></div>
            )}
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {[...Array(4)].map((_, i) =>
            <div key={i} className="h-96 bg-muted rounded-xl"></div>
            )}
          </div>
        </div>
      </div>);

  }

  // Mock data
  const mockStats = [
  {
    id: '1',
    title: 'Active Projects',
    value: '12',
    change: '+2.5%',
    changeType: 'increase' as const,
    icon: 'BriefcaseIcon',
    color: 'bg-brand-primary'
  },
  {
    id: '2',
    title: 'Completed Milestones',
    value: '47',
    change: '+12%',
    changeType: 'increase' as const,
    icon: 'CheckCircleIcon',
    color: 'bg-success'
  },
  {
    id: '3',
    title: 'Team Members',
    value: '28',
    change: '+4',
    changeType: 'increase' as const,
    icon: 'UsersIcon',
    color: 'bg-blue-500'
  },
  {
    id: '4',
    title: 'Documents Shared',
    value: '156',
    change: '+8.3%',
    changeType: 'increase' as const,
    icon: 'DocumentTextIcon',
    color: 'bg-purple-500'
  }];


  const mockMilestones = [
  {
    id: '1',
    title: 'AI Integration Phase 1',
    description: 'Complete initial AI model training and validation testing for customer service automation',
    status: 'in-progress' as const,
    dueDate: 'Dec 15, 2024',
    assignee: 'Sarah Chen',
    progress: 75
  },
  {
    id: '2',
    title: 'Security Audit Review',
    description: 'Comprehensive security assessment and penetration testing of all system components',
    status: 'completed' as const,
    dueDate: 'Nov 30, 2024',
    assignee: 'Mike Rodriguez',
    progress: 100
  },
  {
    id: '3',
    title: 'Database Migration',
    description: 'Migrate legacy database systems to new cloud infrastructure with zero downtime',
    status: 'pending' as const,
    dueDate: 'Jan 10, 2025',
    assignee: 'Alex Kumar',
    progress: 0
  },
  {
    id: '4',
    title: 'User Training Program',
    description: 'Develop and deliver comprehensive training materials for end-user adoption',
    status: 'overdue' as const,
    dueDate: 'Nov 25, 2024',
    assignee: 'Lisa Park',
    progress: 30
  }];


  const mockActivities = [
  {
    id: '1',
    type: 'document' as const,
    title: 'Project Requirements Updated',
    description: 'Technical specifications document has been revised with new API requirements and security protocols',
    timestamp: '2 hours ago',
    user: {
      name: 'Sarah Chen',
      avatar: "https://images.unsplash.com/photo-1597621969117-1a305d3e0c68",
      alt: 'Professional headshot of Asian woman with shoulder-length black hair in navy blazer'
    },
    metadata: {
      documentName: 'tech-specs-v2.1.pdf'
    }
  },
  {
    id: '2',
    type: 'meeting' as const,
    title: 'Sprint Planning Session',
    description: 'Weekly sprint planning meeting completed with all stakeholders and development team members',
    timestamp: '4 hours ago',
    user: {
      name: 'Mike Rodriguez',
      avatar: "https://images.unsplash.com/photo-1695830209166-161b6297541d",
      alt: 'Professional headshot of Hispanic man with short dark hair in white dress shirt'
    },
    metadata: {
      meetingDuration: '45 minutes'
    }
  },
  {
    id: '3',
    type: 'milestone' as const,
    title: 'Security Audit Completed',
    description: 'Comprehensive security assessment has been successfully completed with all critical issues resolved',
    timestamp: '6 hours ago',
    user: {
      name: 'Alex Kumar',
      avatar: "https://images.unsplash.com/photo-1675784206080-4e928963cc8e",
      alt: 'Professional headshot of Indian man with black hair and beard in dark suit'
    }
  },
  {
    id: '4',
    type: 'message' as const,
    title: 'Team Discussion Thread',
    description: 'Active discussion about implementation strategies and timeline adjustments for Q1 deliverables',
    timestamp: '1 day ago',
    user: {
      name: 'Lisa Park',
      avatar: "https://img.rocket.new/generatedImages/rocket_gen_img_1eb79f7aa-1762249002163.png",
      alt: 'Professional headshot of Korean woman with long black hair in light blue blouse'
    },
    metadata: {
      messageCount: 12
    }
  }];


  const mockDocuments = [
  {
    id: '1',
    name: 'Project Charter - AI Implementation.pdf',
    type: 'pdf' as const,
    size: '2.4 MB',
    lastModified: '2 hours ago',
    sharedBy: 'Sarah Chen',
    status: 'approved' as const,
    downloadCount: 15
  },
  {
    id: '2',
    name: 'Technical Architecture Diagram.ppt',
    type: 'ppt' as const,
    size: '8.7 MB',
    lastModified: '1 day ago',
    sharedBy: 'Mike Rodriguez',
    status: 'pending' as const,
    downloadCount: 8
  },
  {
    id: '3',
    name: 'Budget Analysis Q4 2024.xls',
    type: 'xls' as const,
    size: '1.2 MB',
    lastModified: '3 days ago',
    sharedBy: 'Alex Kumar',
    status: 'approved' as const,
    downloadCount: 23
  },
  {
    id: '4',
    name: 'Security Assessment Report.doc',
    type: 'doc' as const,
    size: '3.1 MB',
    lastModified: '1 week ago',
    sharedBy: 'Lisa Park',
    status: 'archived' as const,
    downloadCount: 31
  },
  {
    id: '5',
    name: 'UI Mockups Collection.zip',
    type: 'zip' as const,
    size: '15.3 MB',
    lastModified: '2 weeks ago',
    sharedBy: 'Design Team',
    status: 'draft' as const,
    downloadCount: 7
  }];


  const mockCollaborationTools = [
  {
    id: '1',
    name: 'Video Conference',
    description: 'High-quality video meetings with screen sharing and recording capabilities for team collaboration',
    icon: 'VideoCameraIcon',
    status: 'active' as const,
    participants: 8,
    lastUsed: '2 hours ago',
    color: 'bg-green-500'
  },
  {
    id: '2',
    name: 'Shared Whiteboard',
    description: 'Interactive digital whiteboard for brainstorming sessions and visual project planning',
    icon: 'PencilSquareIcon',
    status: 'inactive' as const,
    participants: 0,
    lastUsed: '1 day ago',
    color: 'bg-blue-500'
  },
  {
    id: '3',
    name: 'Code Review Session',
    description: 'Collaborative code review platform with real-time commenting and approval workflows',
    icon: 'CodeBracketIcon',
    status: 'scheduled' as const,
    participants: 5,
    lastUsed: '3 hours ago',
    color: 'bg-purple-500'
  },
  {
    id: '4',
    name: 'Project Chat',
    description: 'Instant messaging and file sharing for quick team communication and updates',
    icon: 'ChatBubbleLeftRightIcon',
    status: 'active' as const,
    participants: 12,
    lastUsed: '30 minutes ago',
    color: 'bg-brand-primary'
  }];


  const mockQuickActions = [
  {
    id: '1',
    title: 'Schedule Meeting',
    description: 'Book a new meeting with team members',
    icon: 'CalendarDaysIcon',
    color: 'bg-blue-500',
    shortcut: 'Ctrl+M',
    category: 'meeting' as const
  },
  {
    id: '2',
    title: 'Upload Document',
    description: 'Share files with your project team',
    icon: 'ArrowUpTrayIcon',
    color: 'bg-green-500',
    shortcut: 'Ctrl+U',
    category: 'document' as const
  },
  {
    id: '3',
    title: 'Send Message',
    description: 'Quick message to team members',
    icon: 'PaperAirplaneIcon',
    color: 'bg-brand-primary',
    shortcut: 'Ctrl+N',
    category: 'communication' as const
  },
  {
    id: '4',
    title: 'Create Task',
    description: 'Add new task to project board',
    icon: 'PlusCircleIcon',
    color: 'bg-purple-500',
    shortcut: 'Ctrl+T',
    category: 'project' as const
  }];


  const viewTabs = [
  { id: 'dashboard', label: 'Dashboard', icon: 'ChartBarIcon' },
  { id: 'projects', label: 'Projects', icon: 'BriefcaseIcon' },
  { id: 'documents', label: 'Documents', icon: 'DocumentTextIcon' },
  { id: 'collaboration', label: 'Collaboration', icon: 'UsersIcon' }];


  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-card border-b border-border">
        <div className="max-w-7xl mx-auto px-6 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-foreground mb-2">Partnership Portal</h1>
              <p className="text-muted-foreground">Collaborative workspace for project management and team coordination</p>
            </div>
            <div className="flex items-center space-x-4">
            
            </div>
          </div>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="bg-card border-b border-border">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex space-x-1">
            {viewTabs.map((tab) =>
            <button
              key={tab.id}
              onClick={() => setActiveView(tab.id)}
              className={`flex items-center space-x-2 px-4 py-3 text-sm font-medium border-b-2 transition-all duration-300 ${
              activeView === tab.id ?
              'text-brand-primary border-brand-primary' : 'text-muted-foreground border-transparent hover:text-foreground hover:border-border'}`
              }>

                <Icon
                name={tab.icon as any}
                size={16}
                className={activeView === tab.id ? 'text-brand-primary' : 'text-muted-foreground'} />

                <span>{tab.label}</span>
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-6 py-8">
        {activeView === 'dashboard' &&
        <div className="space-y-8">
            {/* Stats */}
            <DashboardStats stats={mockStats} />
            
            {/* Quick Actions */}
            <QuickActions actions={mockQuickActions} />
            
            {/* Main Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <ProjectMilestones milestones={mockMilestones} />
              <RecentActivity activities={mockActivities} />
            </div>
          </div>
        }

        {activeView === 'projects' &&
        <div className="space-y-8">
            <DashboardStats stats={mockStats} />
            <ProjectMilestones milestones={mockMilestones} />
          </div>
        }

        {activeView === 'documents' &&
        <div className="space-y-8">
            <DocumentLibrary documents={mockDocuments} />
          </div>
        }

        {activeView === 'collaboration' &&
        <div className="space-y-8">
            <CollaborationTools tools={mockCollaborationTools} />
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <RecentActivity activities={mockActivities} />
              <QuickActions actions={mockQuickActions} />
            </div>
          </div>
        }
      </div>
    </div>);

};

export default PartnershipPortalInteractive;
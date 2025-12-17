import React from 'react';
import Icon from '@/components/ui/AppIcon';

interface Document {
  id: string;
  name: string;
  type: 'pdf' | 'doc' | 'xls' | 'ppt' | 'img' | 'zip';
  size: string;
  lastModified: string;
  sharedBy: string;
  status: 'approved' | 'pending' | 'draft' | 'archived';
  downloadCount: number;
}

interface DocumentLibraryProps {
  documents: Document[];
}

const DocumentLibrary = ({ documents }: DocumentLibraryProps) => {
  const getFileIcon = (type: string) => {
    switch (type) {
      case 'pdf':
        return 'DocumentTextIcon';
      case 'doc':
        return 'DocumentIcon';
      case 'xls':
        return 'TableCellsIcon';
      case 'ppt':
        return 'PresentationChartBarIcon';
      case 'img':
        return 'PhotoIcon';
      case 'zip':
        return 'ArchiveBoxIcon';
      default:
        return 'DocumentIcon';
    }
  };

  const getFileColor = (type: string) => {
    switch (type) {
      case 'pdf':
        return 'text-red-500';
      case 'doc':
        return 'text-blue-500';
      case 'xls':
        return 'text-green-500';
      case 'ppt':
        return 'text-orange-500';
      case 'img':
        return 'text-purple-500';
      case 'zip':
        return 'text-gray-500';
      default:
        return 'text-muted-foreground';
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'approved':
        return 'bg-success/10 text-success border-success/20';
      case 'pending':
        return 'bg-warning/10 text-warning border-warning/20';
      case 'draft':
        return 'bg-muted/50 text-muted-foreground border-border';
      case 'archived':
        return 'bg-destructive/10 text-destructive border-destructive/20';
      default:
        return 'bg-muted/50 text-muted-foreground border-border';
    }
  };

  return (
    <div className="bg-card border border-border rounded-xl p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-foreground">Document Library</h3>
        <div className="flex items-center space-x-3">
        
          <button className="p-2 text-muted-foreground hover:text-foreground transition-colors duration-300">
            <Icon name="FunnelIcon" size={20} />
          </button>
        </div>
      </div>
      
      <div className="space-y-3">
        {documents.map((doc) => (
          <div
            key={doc.id}
            className="flex items-center justify-between p-4 bg-muted/30 rounded-lg hover:bg-muted/50 transition-colors duration-300 group"
          >
            <div className="flex items-center space-x-4 flex-1 min-w-0">
              <div className={`p-2 rounded-lg bg-background ${getFileColor(doc.type)}`}>
                <Icon 
                  name={getFileIcon(doc.type) as any} 
                  size={20} 
                />
              </div>
              
              <div className="flex-1 min-w-0">
                <div className="flex items-center space-x-3 mb-1">
                  <h4 className="text-sm font-medium text-foreground truncate">
                    {doc.name}
                  </h4>
                  <span className={`px-2 py-1 text-xs font-medium rounded-full border ${getStatusBadge(doc.status)}`}>
                    {doc.status}
                  </span>
                </div>
                <div className="flex items-center space-x-4 text-xs text-muted-foreground">
                  <span>{doc.size}</span>
                  <span>Modified {doc.lastModified}</span>
                  <span>by {doc.sharedBy}</span>
                  <span>{doc.downloadCount} downloads</span>
                </div>
              </div>
            </div>
            
            <div className="flex items-center space-x-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <button className="p-2 text-muted-foreground hover:text-brand-primary transition-colors duration-300">
                <Icon name="EyeIcon" size={16} />
              </button>
              <button className="p-2 text-muted-foreground hover:text-brand-primary transition-colors duration-300">
                <Icon name="ArrowDownTrayIcon" size={16} />
              </button>
              <button className="p-2 text-muted-foreground hover:text-brand-primary transition-colors duration-300">
                <Icon name="ShareIcon" size={16} />
              </button>
              <button className="p-2 text-muted-foreground hover:text-destructive transition-colors duration-300">
                <Icon name="EllipsisVerticalIcon" size={16} />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default DocumentLibrary;
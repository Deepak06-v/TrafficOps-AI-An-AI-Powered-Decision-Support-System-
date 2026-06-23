import React from 'react';
import { Home, User, type LucideIcon } from 'lucide-react';

interface PagePlaceholderProps {
  title: string;
  description: string;
  icon: LucideIcon;
}

export const PagePlaceholder: React.FC<PagePlaceholderProps> = ({ title, description, icon: Icon }) => {
  return (
    <div className="flex h-full flex-col">
      <div className="mb-6">
        <h1 className="text-2xl font-semibold text-foreground tracking-tight">{title}</h1>
        <p className="text-sm text-foreground/60 mt-1">{description}</p>
      </div>
      
      <div className="flex-1 rounded-xl border border-white/5 bg-card flex flex-col items-center justify-center p-8 text-center shadow-sm">
        <div className="flex h-20 w-20 items-center justify-center rounded-full bg-primary/10 mb-6">
          <Icon className="h-10 w-10 text-primary" />
        </div>
        <h2 className="text-xl font-medium text-foreground mb-2">
          {title} Module
        </h2>
        <p className="text-foreground/60 max-w-md mx-auto mb-8">
          This section of TrafficOps AI is currently under development. It will soon be populated with enterprise-grade capabilities tailored for traffic command centers.
        </p>
        <button className="px-4 py-2 bg-primary hover:bg-primary/90 text-white text-sm font-medium rounded-md transition-colors">
          View Documentation
        </button>
      </div>
    </div>
  );
};

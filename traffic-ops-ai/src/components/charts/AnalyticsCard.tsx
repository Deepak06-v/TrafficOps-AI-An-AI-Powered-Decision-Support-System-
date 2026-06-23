import React, { ReactNode } from 'react';

interface AnalyticsCardProps {
  title: string;
  description: string;
  children: ReactNode;
}

export const AnalyticsCard: React.FC<AnalyticsCardProps> = ({ title, description, children }) => {
  return (
    <div className="flex flex-col bg-card/40 backdrop-blur-md border border-white/5 rounded-2xl p-5 shadow-lg h-80">
      <div className="mb-4">
        <h3 className="font-semibold text-foreground tracking-wide text-sm">{title}</h3>
        <p className="text-xs text-foreground/50 mt-1">{description}</p>
      </div>
      <div className="flex-1 min-h-0 relative w-full h-full">
        {children}
      </div>
    </div>
  );
};

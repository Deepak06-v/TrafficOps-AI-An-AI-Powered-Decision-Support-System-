import React from 'react';
import { Search, Bell, User, CloudSun } from 'lucide-react';

export const TopNav = () => {
  return (
    <header className="flex h-16 items-center justify-between border-b border-white/5 bg-card px-6">
      <div className="flex flex-1 items-center gap-4">
        <div className="relative w-96">
          <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
            <Search className="h-4 w-4 text-foreground/50" aria-hidden="true" />
          </div>
          <input
            type="text"
            className="block w-full rounded-md border-0 bg-background py-1.5 pl-10 pr-3 text-foreground placeholder:text-foreground/50 focus:bg-background focus:ring-1 focus:ring-primary sm:text-sm sm:leading-6 transition-colors"
            placeholder="Search commands, resources, or events... (Ctrl+K)"
          />
        </div>
      </div>
      
      <div className="flex items-center gap-6">
        <div className="flex items-center gap-2 text-sm text-foreground/70 bg-white/5 px-3 py-1.5 rounded-md border border-white/5">
          <CloudSun className="h-4 w-4 text-warning" />
          <span>72°F</span>
          <span className="text-foreground/40 px-1">|</span>
          <span>Clear</span>
        </div>
        
        <div className="flex items-center gap-4">
          <button className="relative text-foreground/70 hover:text-foreground transition-colors">
            <span className="absolute -right-1 -top-1 flex h-4 w-4 items-center justify-center rounded-full bg-danger text-[10px] font-medium text-white">
              3
            </span>
            <Bell className="h-5 w-5" />
          </button>
          
          <div className="h-8 w-8 rounded-full bg-primary/20 border border-primary/30 flex items-center justify-center cursor-pointer hover:bg-primary/30 transition-colors">
            <User className="h-4 w-4 text-primary" />
          </div>
        </div>
      </div>
    </header>
  );
};

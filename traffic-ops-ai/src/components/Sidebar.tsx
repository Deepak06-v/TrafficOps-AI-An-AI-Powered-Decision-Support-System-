import React from 'react';
import { NavLink } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Map, 
  AlertTriangle, 
  BrainCircuit, 
  FastForward, 
  Sliders, 
  BarChart3, 
  FileText, 
  MessageSquareWarning, 
  Settings 
} from 'lucide-react';
import { cn } from '../utils/cn';

const navigation = [
  { name: 'Dashboard', href: '/', icon: LayoutDashboard },
  { name: 'Live Map', href: '/map', icon: Map },
  { name: 'Events', href: '/events', icon: AlertTriangle },
  { name: 'AI Prediction', href: '/ai-prediction', icon: BrainCircuit },
  { name: 'Scenario Simulator', href: '/simulator', icon: FastForward },
  { name: 'Resource Optimization', href: '/resources', icon: Sliders },
  { name: 'Analytics', href: '/analytics', icon: BarChart3 },
  { name: 'Reports', href: '/reports', icon: FileText },
  { name: 'AI Copilot', href: '/copilot', icon: MessageSquareWarning },
  { name: 'Settings', href: '/settings', icon: Settings },
];

export const Sidebar = () => {
  return (
    <div className="flex h-full w-64 flex-col bg-card border-r border-white/5">
      <div className="flex h-16 items-center gap-2 px-6 border-b border-white/5">
        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-white font-bold">
          T
        </div>
        <span className="text-lg font-semibold tracking-tight text-foreground">TrafficOps AI</span>
      </div>
      <div className="flex-1 overflow-y-auto py-4">
        <nav className="space-y-1 px-3">
          {navigation.map((item) => (
            <NavLink
              key={item.name}
              to={item.href}
              className={({ isActive }) =>
                cn(
                  "group flex items-center px-3 py-2 text-sm font-medium rounded-md transition-colors",
                  isActive
                    ? "bg-primary/10 text-primary"
                    : "text-foreground/70 hover:bg-white/5 hover:text-foreground"
                )
              }
            >
              <item.icon className="mr-3 h-5 w-5 flex-shrink-0" aria-hidden="true" />
              {item.name}
            </NavLink>
          ))}
        </nav>
      </div>
    </div>
  );
};

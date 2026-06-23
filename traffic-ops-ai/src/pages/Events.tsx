import React, { useState, useMemo } from 'react';
import { 
  Search, Filter, Activity, AlertTriangle, ShieldCheck, ListTodo, Download,
  MapPin, Clock, Brain, AlertCircle, X, Navigation, FileText, BarChart3
} from 'lucide-react';
import { useTrafficIncidents } from '../hooks/useTrafficIncidents';
import { type TrafficIncident } from '../types';
import { cn } from '../utils/cn';

const PriorityColor = {
  Critical: "bg-danger/10 text-danger border-danger/20",
  High: "bg-warning/10 text-warning border-warning/20",
  Medium: "bg-primary/10 text-primary border-primary/20",
  Low: "bg-success/10 text-success border-success/20",
} as const;

const StatusColor = {
  Active: "bg-danger/10 text-danger border-danger/20",
  "Road Closed": "bg-danger/10 text-danger border-danger/20",
  "In Progress": "bg-warning/10 text-warning border-warning/20",
  Monitoring: "bg-primary/10 text-primary border-primary/20",
  Ongoing: "bg-warning/10 text-warning border-warning/20",
  Dispatched: "bg-primary/10 text-primary border-primary/20",
  Cleared: "bg-success/10 text-success border-success/20",
} as const;

export const Events = () => {
  const { incidents, loading, error } = useTrafficIncidents();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedIncident, setSelectedIncident] = useState<TrafficIncident | null>(null);

  // KPIs
  const totalIncidents = incidents.length;
  const openIncidents = incidents.filter(i => i.status !== 'Cleared').length;
  const closedIncidents = incidents.filter(i => i.status === 'Cleared').length;
  const highPriority = incidents.filter(i => i.priority === 'High' || i.priority === 'Critical').length;

  // Filtered Data
  const filteredIncidents = useMemo(() => {
    if (!searchTerm) return incidents;
    const lower = searchTerm.toLowerCase();
    return incidents.filter(i => 
      i.id.toString().includes(lower) ||
      i.location.toLowerCase().includes(lower) ||
      i.event_cause.toLowerCase().includes(lower) ||
      (i.police_station && i.police_station.toLowerCase().includes(lower)) ||
      i.zone.toLowerCase().includes(lower) ||
      (i.junction && i.junction.toLowerCase().includes(lower))
    );
  }, [incidents, searchTerm]);

  return (
    <div className="flex h-[calc(100vh-6rem)] relative">
      
      <div className={cn(
        "flex-1 flex flex-col gap-6 overflow-y-auto animate-in fade-in duration-500 pr-4 transition-all",
        selectedIncident ? "lg:mr-96" : ""
      )}>
        {/* HEADER & STATISTICS */}
        <div className="flex flex-col gap-4 shrink-0">
          <div className="flex justify-between items-end">
            <div>
              <h1 className="text-2xl font-semibold text-foreground tracking-tight">Incident Management</h1>
              <p className="text-sm text-foreground/60 mt-1">Centralized dispatch, monitoring, and resolution center.</p>
            </div>
            <button className="flex items-center gap-2 bg-background border border-white/10 hover:bg-white/5 px-4 py-2 rounded-lg text-sm font-medium text-foreground transition-colors shadow-sm">
              <Download className="w-4 h-4 text-primary" /> Export CSV
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            {[
              { label: 'Total Incidents', value: totalIncidents, icon: ListTodo, color: 'text-primary' },
              { label: 'Open Incidents', value: openIncidents, icon: Activity, color: 'text-warning' },
              { label: 'Closed Incidents', value: closedIncidents, icon: ShieldCheck, color: 'text-success' },
              { label: 'High Priority', value: highPriority, icon: AlertTriangle, color: 'text-danger' },
            ].map((stat, i) => (
              <div key={i} className="bg-card/40 backdrop-blur-md border border-white/5 rounded-xl p-4 flex items-center justify-between shadow-sm">
                <div>
                  <p className="text-[10px] font-bold text-foreground/50 uppercase tracking-widest mb-1">{stat.label}</p>
                  <p className="text-2xl font-bold text-foreground tracking-tight">{stat.value}</p>
                </div>
                <div className={cn("p-2 rounded-lg bg-background/50", stat.color)}>
                  <stat.icon className="w-5 h-5" />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* SEARCH & FILTERS */}
        <div className="bg-card/40 backdrop-blur-md border border-white/5 rounded-xl p-4 shadow-sm flex flex-col gap-4 shrink-0">
          <div className="flex items-center gap-4">
            <div className="relative flex-1">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Search className="w-4 h-4 text-foreground/40" />
              </div>
              <input
                type="text"
                placeholder="Search by ID, Address, Cause, Station, or Zone..."
                className="w-full bg-background border border-white/10 rounded-lg pl-10 pr-4 py-2 text-sm text-foreground focus:ring-1 focus:ring-primary outline-none transition-shadow"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <button className="flex items-center gap-2 bg-primary/10 hover:bg-primary/20 text-primary border border-primary/20 px-4 py-2 rounded-lg text-sm font-medium transition-colors whitespace-nowrap">
              <Filter className="w-4 h-4" /> Advanced Filters
            </button>
            <button className="text-sm font-medium text-foreground/50 hover:text-foreground transition-colors whitespace-nowrap px-2">
              Reset Filters
            </button>
          </div>
          <div className="flex gap-2 overflow-x-auto pb-1 hide-scrollbar">
            {['Event Type', 'Event Cause', 'Priority', 'Status', 'Zone', 'Police Station', 'Road Closure', 'Date Range'].map((filter, i) => (
              <select key={i} className="bg-background border border-white/5 rounded-md text-xs py-1.5 px-3 text-foreground/80 outline-none hover:border-white/10 cursor-pointer min-w-[120px]">
                <option>{filter}</option>
              </select>
            ))}
          </div>
        </div>

        {/* TABLE */}
        <div className="bg-card/40 backdrop-blur-md border border-white/5 rounded-xl shadow-sm flex-1 min-h-0 flex flex-col overflow-hidden">
          <div className="overflow-auto flex-1 relative">
            {loading ? (
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
              </div>
            ) : error ? (
              <div className="p-8 text-center text-danger">{error}</div>
            ) : (
              <table className="w-full text-left border-collapse min-w-[1000px]">
                <thead className="bg-card/80 backdrop-blur-xl sticky top-0 z-10 border-b border-white/10">
                  <tr>
                    <th className="py-3 px-4 text-xs font-semibold text-foreground/50 uppercase tracking-wider">ID</th>
                    <th className="py-3 px-4 text-xs font-semibold text-foreground/50 uppercase tracking-wider">Event Type</th>
                    <th className="py-3 px-4 text-xs font-semibold text-foreground/50 uppercase tracking-wider">Cause</th>
                    <th className="py-3 px-4 text-xs font-semibold text-foreground/50 uppercase tracking-wider">Address</th>
                    <th className="py-3 px-4 text-xs font-semibold text-foreground/50 uppercase tracking-wider">Priority</th>
                    <th className="py-3 px-4 text-xs font-semibold text-foreground/50 uppercase tracking-wider">Status</th>
                    <th className="py-3 px-4 text-xs font-semibold text-foreground/50 uppercase tracking-wider">Station</th>
                    <th className="py-3 px-4 text-xs font-semibold text-foreground/50 uppercase tracking-wider">Zone</th>
                    <th className="py-3 px-4 text-xs font-semibold text-foreground/50 uppercase tracking-wider">Start Time</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {filteredIncidents.map((inc) => (
                    <tr 
                      key={inc.id} 
                      onClick={() => setSelectedIncident(inc)}
                      className={cn(
                        "hover:bg-white/5 cursor-pointer transition-colors",
                        selectedIncident?.id === inc.id ? "bg-white/10" : ""
                      )}
                    >
                      <td className="py-3 px-4 text-sm font-medium text-foreground/80">INC-{inc.id}</td>
                      <td className="py-3 px-4 text-sm text-foreground">{inc.event_type}</td>
                      <td className="py-3 px-4 text-sm text-foreground/70">{inc.event_cause}</td>
                      <td className="py-3 px-4 text-sm text-foreground/90 font-medium">{inc.location}</td>
                      <td className="py-3 px-4">
                        <span className={cn("text-[10px] uppercase tracking-widest px-2 py-0.5 rounded border font-bold", PriorityColor[inc.priority as keyof typeof PriorityColor] || PriorityColor.Medium)}>
                          {inc.priority}
                        </span>
                      </td>
                      <td className="py-3 px-4">
                        <span className={cn("text-[10px] uppercase tracking-widest px-2 py-0.5 rounded border font-bold", StatusColor[inc.status as keyof typeof StatusColor] || StatusColor.Monitoring)}>
                          {inc.status}
                        </span>
                      </td>
                      <td className="py-3 px-4 text-sm text-foreground/70">{inc.police_station || 'N/A'}</td>
                      <td className="py-3 px-4 text-sm text-foreground/70">{inc.zone}</td>
                      <td className="py-3 px-4 text-sm text-foreground/70">{inc.start_time}</td>
                    </tr>
                  ))}
                  {filteredIncidents.length === 0 && (
                    <tr>
                      <td colSpan={9} className="py-8 text-center text-foreground/40 text-sm">No incidents found matching criteria.</td>
                    </tr>
                  )}
                </tbody>
              </table>
            )}
          </div>
        </div>
      </div>

      {/* INCIDENT DETAILS DRAWER */}
      {selectedIncident && (
        <div className="absolute top-0 right-0 h-full w-full lg:w-96 bg-card/90 backdrop-blur-2xl border-l border-white/10 shadow-2xl flex flex-col z-50 animate-in slide-in-from-right-8 duration-300">
          <div className="p-5 border-b border-white/10 flex items-center justify-between shrink-0">
            <div>
              <h2 className="text-lg font-bold text-foreground">Incident Details</h2>
              <p className="text-xs text-foreground/50 font-mono mt-0.5">ID: INC-{selectedIncident.id}</p>
            </div>
            <button 
              onClick={() => setSelectedIncident(null)}
              className="p-1.5 hover:bg-white/10 rounded-lg text-foreground/50 hover:text-foreground transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
          
          <div className="flex-1 overflow-y-auto p-5 space-y-6">
            
            {/* Badges & Title */}
            <div>
              <div className="flex flex-wrap gap-2 mb-3">
                <span className={cn("text-[10px] uppercase tracking-widest px-2 py-0.5 rounded border font-bold", PriorityColor[selectedIncident.priority as keyof typeof PriorityColor] || PriorityColor.Medium)}>
                  {selectedIncident.priority} Priority
                </span>
                <span className={cn("text-[10px] uppercase tracking-widest px-2 py-0.5 rounded border font-bold", StatusColor[selectedIncident.status as keyof typeof StatusColor] || StatusColor.Monitoring)}>
                  {selectedIncident.status}
                </span>
                {selectedIncident.road_closure && (
                  <span className="text-[10px] uppercase tracking-widest px-2 py-0.5 rounded border font-bold bg-danger/10 text-danger border-danger/20">
                    Road Closed
                  </span>
                )}
              </div>
              <h3 className="text-2xl font-bold text-foreground mb-1">{selectedIncident.event_type}</h3>
              <p className="text-sm font-medium text-primary flex items-center gap-1.5">
                <AlertCircle className="w-4 h-4" /> Cause: {selectedIncident.event_cause}
              </p>
              <p className="text-sm text-foreground/70 mt-3 leading-relaxed">{selectedIncident.description}</p>
            </div>

            {/* AI Recommendation Panel */}
            <div className="bg-gradient-to-br from-purple-500/10 to-primary/5 border border-purple-500/20 rounded-xl p-4 shadow-sm relative overflow-hidden">
              <div className="absolute top-0 left-0 w-1 h-full bg-purple-500"></div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-purple-400 flex items-center gap-1.5 mb-3">
                <Brain className="w-4 h-4" /> AI Telemetry Analysis
              </h4>
              <div className="grid grid-cols-2 gap-3 text-sm">
                <div>
                  <p className="text-[10px] uppercase text-foreground/40 font-semibold">Severity Score</p>
                  <p className="font-bold text-danger">9.2 / 10</p>
                </div>
                <div>
                  <p className="text-[10px] uppercase text-foreground/40 font-semibold">Clearance Est.</p>
                  <p className="font-bold text-warning">45 mins</p>
                </div>
                <div className="col-span-2">
                  <p className="text-[10px] uppercase text-foreground/40 font-semibold">Action Plan</p>
                  <p className="text-foreground/90 font-medium">Deploy 2 units, 1 heavy tow truck. Initiate Diversion Protocol B for adjacent junction.</p>
                </div>
              </div>
            </div>

            {/* Location & Metadata */}
            <div className="space-y-4 bg-background/50 rounded-xl p-4 border border-white/5">
              <div>
                <p className="text-[10px] uppercase tracking-wider text-foreground/40 font-semibold mb-1">Address</p>
                <p className="text-sm font-medium text-foreground">{selectedIncident.location}</p>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-[10px] uppercase tracking-wider text-foreground/40 font-semibold mb-1">Coordinates</p>
                  <p className="text-xs font-mono text-foreground/80">{selectedIncident.coordinates?.[0].toFixed(4)}, {selectedIncident.coordinates?.[1].toFixed(4)}</p>
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-wider text-foreground/40 font-semibold mb-1">Zone</p>
                  <p className="text-sm font-medium text-foreground/80">{selectedIncident.zone}</p>
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-wider text-foreground/40 font-semibold mb-1">Police Station</p>
                  <p className="text-sm font-medium text-foreground/80">{selectedIncident.police_station || 'N/A'}</p>
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-wider text-foreground/40 font-semibold mb-1">Junction</p>
                  <p className="text-sm font-medium text-foreground/80">{selectedIncident.junction || 'N/A'}</p>
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-wider text-foreground/40 font-semibold mb-1">Start Time</p>
                  <p className="text-sm font-medium text-foreground/80">{selectedIncident.start_time}</p>
                </div>
                {selectedIncident.resolved_time && (
                  <div>
                    <p className="text-[10px] uppercase tracking-wider text-foreground/40 font-semibold mb-1">Resolved</p>
                    <p className="text-sm font-medium text-success">{selectedIncident.resolved_time}</p>
                  </div>
                )}
              </div>
            </div>

          </div>

          {/* QUICK ACTIONS */}
          <div className="p-5 border-t border-white/10 shrink-0 bg-card/80">
            <h4 className="text-[10px] font-bold uppercase tracking-widest text-foreground/40 mb-3">Quick Actions</h4>
            <div className="grid grid-cols-2 gap-2">
              <button className="flex items-center justify-center gap-2 bg-primary/10 hover:bg-primary/20 text-primary border border-primary/20 text-xs font-semibold py-2.5 rounded-lg transition-colors">
                <Navigation className="w-3.5 h-3.5" /> View on Map
              </button>
              <button className="flex items-center justify-center gap-2 bg-purple-500/10 hover:bg-purple-500/20 text-purple-400 border border-purple-500/20 text-xs font-semibold py-2.5 rounded-lg transition-colors">
                <Brain className="w-3.5 h-3.5" /> Run Prediction
              </button>
              <button className="flex items-center justify-center gap-2 bg-background border border-white/10 hover:bg-white/5 text-foreground text-xs font-semibold py-2.5 rounded-lg transition-colors col-span-2">
                <FileText className="w-3.5 h-3.5" /> Generate Incident Report
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};

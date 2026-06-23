import React from 'react';
import { 
  AlertCircle, 
  Car, 
  MapPin, 
  TrendingUp, 
  Clock, 
  Users, 
  Brain,
  ShieldAlert,
  ChevronRight,
  Activity,
  CloudRain,
  Map,
  AlertTriangle
} from 'lucide-react';
import { cn } from '../utils/cn';
import { useDashboard } from '../hooks/useDashboard';
import { AnalyticsCard } from '../components/charts/AnalyticsCard';
import { IncidentTypeChart } from '../components/charts/IncidentTypeChart';
import { PriorityChart } from '../components/charts/PriorityChart';
import { ZoneChart } from '../components/charts/ZoneChart';

// --- ICON MAPPER ---
const IconMap: Record<string, React.ElementType> = {
  AlertCircle, Car, MapPin, TrendingUp, Clock, Users, Brain, ShieldAlert, Activity, CloudRain, Map, AlertTriangle
};

const StatusColor = {
  primary: "text-primary bg-primary/10 border-primary/20",
  success: "text-success bg-success/10 border-success/20",
  warning: "text-warning bg-warning/10 border-warning/20",
  danger: "text-danger bg-danger/10 border-danger/20",
} as const;

export const Dashboard = () => {
  const { data, loading, error } = useDashboard();

  if (loading) {
    return (
      <div className="flex flex-col gap-8 pb-8 animate-pulse">
        <div>
          <div className="h-8 w-64 bg-white/5 rounded-md mb-2"></div>
          <div className="h-4 w-96 bg-white/5 rounded-md"></div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 xl:grid-cols-7 gap-4">
          {[...Array(7)].map((_, i) => <div key={i} className="h-36 bg-white/5 rounded-xl"></div>)}
        </div>
        <div className="h-[600px] w-full bg-white/5 rounded-2xl"></div>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {[...Array(3)].map((_, i) => <div key={i} className="h-[400px] bg-white/5 rounded-2xl"></div>)}
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {[...Array(3)].map((_, i) => <div key={i} className="h-80 bg-white/5 rounded-2xl"></div>)}
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex items-center justify-center h-full">
        <div className="text-danger flex flex-col items-center gap-2">
          <ShieldAlert className="w-8 h-8" />
          <p className="font-semibold">{error}</p>
        </div>
      </div>
    );
  }

  const { stats, events, alerts, insights, timeline, mapMarkers, analytics } = data;

  return (
    <div className="flex flex-col gap-8 pb-8 animate-in fade-in duration-700">
      
      {/* HEADER */}
      <header className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-foreground tracking-tight">Command Center</h1>
          <p className="text-sm font-medium text-foreground/50 mt-1.5">Real-time Bengaluru Traffic Network Status & AI Telemetry</p>
        </div>
        <div className="flex items-center gap-3">
          <span className="flex h-3 w-3 relative">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-success opacity-75"></span>
            <span className="relative inline-flex rounded-full h-3 w-3 bg-success"></span>
          </span>
          <span className="text-sm font-medium text-foreground/70 tracking-wide uppercase">System Operational</span>
        </div>
      </header>

      {/* TOP SECTION: KPIs */}
      <section>
        <div className="mb-4">
          <h2 className="text-sm font-semibold text-foreground/80 tracking-wider uppercase">Key Performance Indicators</h2>
          <p className="text-xs text-foreground/40 mt-1">Live metrics from across the city network updated every 5s</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-7 gap-4">
          {stats.map((kpi) => {
            const IconComponent = IconMap[kpi.icon] || AlertCircle;
            return (
              <div 
                key={kpi.id} 
                className="group relative overflow-hidden rounded-xl bg-gradient-to-br from-card/90 to-card/40 backdrop-blur-md border border-white/5 p-5 transition-all duration-300 hover:bg-card hover:border-white/10 hover:shadow-2xl hover:shadow-black/40 hover:-translate-y-1 flex flex-col justify-between h-36"
              >
                <div className="flex justify-between items-start mb-4">
                  <span className="text-sm font-medium text-foreground/70 leading-tight pr-2">{kpi.title}</span>
                  <div className={cn("p-2 rounded-lg border flex-shrink-0 bg-background/50 shadow-inner", StatusColor[kpi.status])}>
                    <IconComponent className="w-4 h-4" />
                  </div>
                </div>
                
                <div className="relative z-10">
                  <div className="flex items-baseline gap-2">
                    <span className="text-3xl font-bold text-foreground tracking-tight">{kpi.value}</span>
                    <span className={cn(
                      "text-xs font-bold px-1.5 py-0.5 rounded-md", 
                      kpi.trend.startsWith('+') && kpi.status === 'danger' ? "text-danger bg-danger/10" :
                      kpi.trend.startsWith('-') && kpi.status === 'success' ? "text-success bg-success/10" :
                      kpi.trend.startsWith('+') ? "text-warning bg-warning/10" : "text-foreground/50 bg-white/5"
                    )}>
                      {kpi.trend}
                    </span>
                  </div>
                </div>

                <div className={cn(
                  "absolute -bottom-6 -right-6 w-24 h-24 rounded-full blur-2xl opacity-20 group-hover:opacity-40 transition-opacity duration-500",
                  kpi.status === 'primary' ? 'bg-primary' :
                  kpi.status === 'success' ? 'bg-success' :
                  kpi.status === 'warning' ? 'bg-warning' : 'bg-danger'
                )} />
              </div>
            );
          })}
        </div>
      </section>

      {/* MIDDLE SECTION: INTERACTIVE MAP */}
      <section className="flex flex-col gap-4">
        <div>
          <h2 className="text-sm font-semibold text-foreground/80 tracking-wider uppercase">Geospatial Command Map</h2>
          <p className="text-xs text-foreground/40 mt-1">Interactive visualization of traffic density, units, and anomalies</p>
        </div>
        <div className="relative w-full h-[600px] rounded-2xl overflow-hidden border border-white/5 bg-[#080d18] shadow-2xl shadow-black/20 group">
          <div className="absolute inset-0 opacity-10 bg-[linear-gradient(to_right,#ffffff1a_1px,transparent_1px),linear-gradient(to_bottom,#ffffff1a_1px,transparent_1px)] bg-[size:32px_32px]"></div>
          <div className="absolute inset-0 bg-gradient-to-t from-background/50 to-transparent pointer-events-none"></div>

          <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-10 transition-opacity duration-700 group-hover:opacity-20">
            <MapPin className="w-48 h-48 text-primary blur-sm" />
          </div>

          <div className="absolute top-6 right-6 flex flex-col gap-2 bg-card/60 backdrop-blur-xl border border-white/10 rounded-xl p-2 z-10 shadow-lg">
            <button className="p-2.5 hover:bg-white/10 rounded-lg text-foreground/70 hover:text-foreground transition-all"><Map className="w-5 h-5" /></button>
            <div className="h-px bg-white/10 mx-2"></div>
            <button className="p-2.5 hover:bg-white/10 rounded-lg text-foreground/70 hover:text-primary transition-all"><Activity className="w-5 h-5" /></button>
            <button className="p-2.5 hover:bg-white/10 rounded-lg text-foreground/70 hover:text-success transition-all"><Users className="w-5 h-5" /></button>
          </div>

          {mapMarkers.map((marker) => (
            <div 
              key={marker.id} 
              className="absolute z-10 flex flex-col items-center group/marker cursor-pointer hover:scale-110 transition-transform duration-300"
              style={{ top: marker.top, left: marker.left }}
            >
              <div className="relative flex h-5 w-5">
                <span className={cn(
                  "animate-ping absolute inline-flex h-full w-full rounded-full opacity-60",
                  marker.type === 'incident' ? 'bg-warning' : marker.type === 'closure' ? 'bg-danger' : 'bg-primary'
                )}></span>
                <span className={cn(
                  "relative inline-flex rounded-full h-5 w-5 border-2 border-[#0B1220] shadow-lg",
                  marker.type === 'incident' ? 'bg-warning' : marker.type === 'closure' ? 'bg-danger' : 'bg-primary'
                )}></span>
              </div>
              <div className="absolute top-8 opacity-0 translate-y-2 group-hover/marker:opacity-100 group-hover/marker:translate-y-0 transition-all duration-300 bg-card/90 backdrop-blur-xl border border-white/10 text-xs font-semibold px-3 py-1.5 rounded-md shadow-2xl whitespace-nowrap text-foreground z-20 pointer-events-none">
                {marker.label}
              </div>
            </div>
          ))}
          
          <div className="absolute bottom-6 left-6 right-6 flex justify-between items-end pointer-events-none">
            <div className="bg-card/60 backdrop-blur-xl border border-white/10 px-5 py-3 rounded-xl pointer-events-auto shadow-lg">
              <p className="text-[10px] font-bold text-foreground/40 uppercase tracking-widest mb-1.5">Live Focus Region</p>
              <p className="text-base font-semibold text-foreground tracking-tight">Bengaluru Central</p>
            </div>
            
            <div className="flex gap-6 bg-card/60 backdrop-blur-xl border border-white/10 px-6 py-3 rounded-xl pointer-events-auto shadow-lg">
              <div className="flex items-center gap-2.5"><span className="w-2.5 h-2.5 rounded-full bg-warning shadow-[0_0_8px_var(--color-warning)]"></span><span className="text-xs font-medium text-foreground/80">Incidents</span></div>
              <div className="flex items-center gap-2.5"><span className="w-2.5 h-2.5 rounded-full bg-danger shadow-[0_0_8px_var(--color-danger)]"></span><span className="text-xs font-medium text-foreground/80">Closures</span></div>
              <div className="flex items-center gap-2.5"><span className="w-2.5 h-2.5 rounded-full bg-primary shadow-[0_0_8px_var(--color-primary)]"></span><span className="text-xs font-medium text-foreground/80">Police Units</span></div>
            </div>
          </div>
        </div>
      </section>

      {/* CHARTS SECTION */}
      {analytics && (
        <section className="flex flex-col gap-4">
          <div>
            <h2 className="text-sm font-semibold text-foreground/80 tracking-wider uppercase">Analytics Overview</h2>
            <p className="text-xs text-foreground/40 mt-1">Real-time breakdown of incident types, priorities, and zone distribution</p>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <AnalyticsCard title="Incident Types" description="Distribution of traffic incidents by category">
              <IncidentTypeChart data={analytics.incidentTypes} />
            </AnalyticsCard>
            <AnalyticsCard title="Priority Distribution" description="Active incidents grouped by severity level">
              <PriorityChart data={analytics.priorityDistribution} />
            </AnalyticsCard>
            <AnalyticsCard title="Incidents by Zone" description="Geographical distribution across Bengaluru">
              <ZoneChart data={analytics.incidentsByZone} />
            </AnalyticsCard>
          </div>
        </section>
      )}

      {/* BOTTOM PANELS */}
      <section className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Recent Events */}
        <div className="flex flex-col gap-4">
          <div>
            <h2 className="text-sm font-semibold text-foreground/80 tracking-wider uppercase">Active Dispatch Logs</h2>
            <p className="text-xs text-foreground/40 mt-1">Recently reported field events and response status</p>
          </div>
          <div className="flex flex-col bg-card/40 backdrop-blur-md border border-white/5 rounded-2xl overflow-hidden shadow-lg h-[400px]">
            <div className="p-5 border-b border-white/5 bg-background/20 flex justify-between items-center">
              <h3 className="font-semibold text-foreground flex items-center gap-2.5">
                <Activity className="w-4 h-4 text-primary" />
                Recent Events
              </h3>
              <button className="text-xs text-primary hover:text-primary/80 font-medium transition-colors">View All</button>
            </div>
            <div className="flex-1 overflow-y-auto p-3 space-y-1">
              {events.map((ev) => (
                <div key={ev.id} className="flex flex-col gap-2.5 p-3.5 hover:bg-white/5 rounded-xl transition-all cursor-pointer group">
                  <div className="flex justify-between items-start">
                    <span className="text-sm font-medium text-foreground/90 group-hover:text-primary transition-colors">{ev.event_type}</span>
                    <span className={cn(
                      "text-[10px] uppercase tracking-widest px-2.5 py-0.5 rounded-md border font-bold",
                      ev.priority === 'Critical' ? 'bg-danger/10 text-danger border-danger/20' :
                      ev.priority === 'High' ? 'bg-warning/10 text-warning border-warning/20' :
                      'bg-success/10 text-success border-success/20'
                    )}>
                      {ev.priority}
                    </span>
                  </div>
                  <div className="flex justify-between items-center text-xs text-foreground/50">
                    <div className="flex items-center gap-3">
                      <span className="flex items-center gap-1.5"><MapPin className="w-3.5 h-3.5" /> {ev.location} ({ev.zone})</span>
                      <span className="w-1 h-1 rounded-full bg-white/20"></span>
                      <span className="flex items-center gap-1.5"><Clock className="w-3.5 h-3.5" /> {ev.start_time}</span>
                    </div>
                    <span className="font-semibold text-foreground/70">{ev.status}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* AI Insights */}
        <div className="flex flex-col gap-4">
          <div>
            <h2 className="text-sm font-semibold text-foreground/80 tracking-wider uppercase">Predictive Intelligence</h2>
            <p className="text-xs text-foreground/40 mt-1">Actionable recommendations generated by TrafficOps AI</p>
          </div>
          <div className="flex flex-col bg-card/40 backdrop-blur-md border border-white/5 rounded-2xl overflow-hidden shadow-lg h-[400px] relative group">
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-primary via-purple-500 to-primary opacity-70 group-hover:opacity-100 transition-opacity duration-500"></div>
            <div className="p-5 border-b border-white/5 bg-background/20 flex justify-between items-center">
              <h3 className="font-semibold text-foreground flex items-center gap-2.5">
                <Brain className="w-4 h-4 text-purple-400" />
                Copilot Insights
              </h3>
            </div>
            <div className="flex-1 overflow-y-auto p-4 space-y-3">
              {insights.map((insight) => (
                <div key={insight.id} className="p-4 rounded-xl bg-gradient-to-br from-primary/5 to-transparent border border-primary/10 hover:border-primary/30 flex flex-col gap-3 transition-all duration-300 hover:shadow-md">
                  <p className="text-sm text-foreground/90 font-medium leading-relaxed">{insight.text}</p>
                  <button className="self-start flex items-center gap-1 text-xs font-bold tracking-wide text-primary bg-primary/10 hover:bg-primary/20 px-3.5 py-1.5 rounded-lg transition-colors">
                    {insight.action} <ChevronRight className="w-3.5 h-3.5 ml-1" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Alerts */}
        <div className="flex flex-col gap-4">
          <div>
            <h2 className="text-sm font-semibold text-foreground/80 tracking-wider uppercase">Critical Telemetry</h2>
            <p className="text-xs text-foreground/40 mt-1">High-priority system and environmental anomalies</p>
          </div>
          <div className="flex flex-col bg-card/40 backdrop-blur-md border border-white/5 rounded-2xl overflow-hidden shadow-lg h-[400px]">
            <div className="p-5 border-b border-white/5 bg-background/20 flex justify-between items-center">
              <h3 className="font-semibold text-foreground flex items-center gap-2.5">
                <ShieldAlert className="w-4 h-4 text-danger" />
                System Alerts
              </h3>
              <span className="flex h-5 w-5 items-center justify-center rounded-full bg-danger/20 text-[10px] font-bold text-danger border border-danger/20">
                {alerts.length}
              </span>
            </div>
            <div className="flex-1 overflow-y-auto p-4 space-y-3">
              {alerts.map((alert) => {
                const IconComponent = IconMap[alert.icon] || ShieldAlert;
                return (
                  <div key={alert.id} className={cn(
                    "p-4 rounded-xl border flex gap-3.5 items-start transition-all hover:-translate-y-0.5",
                    alert.severity === 'danger' ? 'bg-danger/5 border-danger/10 hover:border-danger/30 hover:shadow-lg hover:shadow-danger/10' :
                    alert.severity === 'warning' ? 'bg-warning/5 border-warning/10 hover:border-warning/30 hover:shadow-lg hover:shadow-warning/10' :
                    'bg-primary/5 border-primary/10 hover:border-primary/30 hover:shadow-lg hover:shadow-primary/10'
                  )}>
                    <div className={cn(
                      "p-2.5 rounded-xl border",
                      alert.severity === 'danger' ? 'bg-danger/10 text-danger border-danger/20' :
                      alert.severity === 'warning' ? 'bg-warning/10 text-warning border-warning/20' :
                      'bg-primary/10 text-primary border-primary/20'
                    )}>
                      <IconComponent className="w-5 h-5" />
                    </div>
                    <div className="pt-0.5">
                      <h4 className={cn(
                        "text-sm font-bold tracking-wide mb-1",
                        alert.severity === 'danger' ? 'text-red-400' :
                        alert.severity === 'warning' ? 'text-amber-400' :
                        'text-blue-400'
                      )}>{alert.title}</h4>
                      <p className="text-xs text-foreground/60 leading-relaxed font-medium">{alert.desc}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

      </section>

      {/* FOOTER: Traffic Timeline */}
      <section className="mt-4">
        <div className="mb-4">
          <h2 className="text-sm font-semibold text-foreground/80 tracking-wider uppercase">Operational Timeline</h2>
          <p className="text-xs text-foreground/40 mt-1">Chronological summary of today's major traffic events</p>
        </div>
        <div className="bg-card/40 backdrop-blur-md border border-white/5 rounded-2xl p-8 shadow-lg">
          <div className="relative">
            <div className="absolute top-1/2 left-0 right-0 h-0.5 bg-white/5 -translate-y-1/2 hidden md:block"></div>
            
            <div className="flex flex-col md:flex-row justify-between gap-6 md:gap-4">
              {timeline.map((te, i) => (
                <div key={i} className="relative z-10 flex md:flex-col items-center gap-4 md:gap-5 group cursor-default">
                  <div className="hidden md:block text-[11px] font-bold tracking-widest text-foreground/40 group-hover:text-primary transition-colors">{te.time}</div>
                  
                  <div className="w-4 h-4 rounded-full bg-background border-4 border-white/10 group-hover:border-primary group-hover:scale-125 transition-all duration-300 shadow-xl group-hover:shadow-[0_0_20px_rgba(37,99,235,0.6)]"></div>
                  
                  <div className="md:hidden text-[11px] font-bold tracking-widest text-foreground/40 w-12">{te.time}</div>
                  <div className="text-sm font-semibold text-foreground/70 group-hover:text-foreground transition-colors md:absolute md:top-14 md:text-center md:w-28 leading-tight">{te.event}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

    </div>
  );
};

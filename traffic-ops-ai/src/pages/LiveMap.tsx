import React, { useState, useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { useDashboard } from '../hooks/useDashboard';
import { type TrafficIncident } from '../types';
import { 
  Filter, 
  Map as MapIcon, 
  Activity, 
  MapPin, 
  AlertTriangle,
  X,
  Layers,
  ThermometerSun,
  Shield,
  Road
} from 'lucide-react';
import { cn } from '../utils/cn';

// Custom Map Marker Icon Generator
const createCustomIcon = (type: string, priority: string) => {
  let colorClass = 'bg-primary';
  if (priority === 'Critical' || priority === 'High') colorClass = 'bg-danger';
  else if (type === 'Road Maintenance' || type === 'Tree Fall') colorClass = 'bg-warning';

  const html = `
    <div class="relative flex h-6 w-6 items-center justify-center">
      <span class="animate-ping absolute inline-flex h-full w-full rounded-full opacity-60 ${colorClass}"></span>
      <span class="relative inline-flex rounded-full h-4 w-4 border-2 border-[#0B1220] shadow-lg ${colorClass}"></span>
    </div>
  `;

  return L.divIcon({
    html,
    className: 'custom-leaflet-icon',
    iconSize: [24, 24],
    iconAnchor: [12, 12],
    popupAnchor: [0, -12],
  });
};

export const LiveMap = () => {
  const { data, loading, error } = useDashboard();
  const [selectedIncident, setSelectedIncident] = useState<TrafficIncident | null>(null);
  
  // Skeletons
  if (loading) {
    return (
      <div className="flex flex-col gap-6 h-[calc(100vh-8rem)] animate-pulse">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 h-24">
          {[...Array(4)].map((_, i) => <div key={i} className="bg-white/5 rounded-xl"></div>)}
        </div>
        <div className="flex-1 bg-white/5 rounded-2xl"></div>
      </div>
    );
  }

  if (error) {
    return <div className="text-danger p-4">Error loading map data: {error}</div>;
  }

  const { events, stats } = data;

  const totalIncidents = events.length;
  const activeEvents = events.filter(e => e.status === 'Active' || e.status === 'In Progress').length;
  const roadClosures = events.filter(e => e.roadClosure).length;
  const highPriority = events.filter(e => e.priority === 'High' || e.priority === 'Critical').length;

  return (
    <div className="flex flex-col h-[calc(100vh-6rem)] gap-4 animate-in fade-in duration-500 pb-2">
      
      {/* HEADER & STATISTICS */}
      <div className="flex flex-col xl:flex-row justify-between gap-4 shrink-0">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 flex-1">
          {[
            { label: 'Total Incidents', value: totalIncidents, icon: Activity, color: 'text-primary' },
            { label: 'Active Events', value: activeEvents, icon: MapPin, color: 'text-success' },
            { label: 'Road Closures', value: roadClosures, icon: AlertTriangle, color: 'text-warning' },
            { label: 'High Priority', value: highPriority, icon: AlertTriangle, color: 'text-danger' },
          ].map((stat, i) => (
            <div key={i} className="bg-card/40 backdrop-blur-md border border-white/5 rounded-xl p-4 flex items-center justify-between shadow-lg">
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

      {/* MAIN CONTENT AREA */}
      <div className="flex flex-col lg:flex-row gap-4 flex-1 min-h-0">
        
        {/* LEFT FILTER PANEL */}
        <div className="w-full lg:w-72 bg-card/40 backdrop-blur-md border border-white/5 rounded-xl flex flex-col shadow-lg shrink-0 overflow-y-auto">
          <div className="p-4 border-b border-white/5 flex items-center justify-between sticky top-0 bg-card/90 z-10">
            <h2 className="font-semibold text-foreground flex items-center gap-2">
              <Filter className="w-4 h-4 text-primary" />
              Filters
            </h2>
            <button className="text-xs text-foreground/50 hover:text-foreground">Reset</button>
          </div>
          <div className="p-4 space-y-4">
            <div>
              <label className="text-xs font-semibold text-foreground/60 mb-1.5 block">Event Type</label>
              <select className="w-full bg-background border border-white/10 rounded-md text-sm p-2 text-foreground focus:ring-1 focus:ring-primary outline-none">
                <option>All Types</option>
                <option>Accident</option>
                <option>Vehicle Breakdown</option>
                <option>Tree Fall</option>
              </select>
            </div>
            <div>
              <label className="text-xs font-semibold text-foreground/60 mb-1.5 block">Priority</label>
              <select className="w-full bg-background border border-white/10 rounded-md text-sm p-2 text-foreground focus:ring-1 focus:ring-primary outline-none">
                <option>All Priorities</option>
                <option>Critical</option>
                <option>High</option>
                <option>Medium</option>
                <option>Low</option>
              </select>
            </div>
            <div>
              <label className="text-xs font-semibold text-foreground/60 mb-1.5 block">Zone</label>
              <select className="w-full bg-background border border-white/10 rounded-md text-sm p-2 text-foreground focus:ring-1 focus:ring-primary outline-none">
                <option>All Zones</option>
                <option>North</option>
                <option>South</option>
                <option>East</option>
                <option>West</option>
                <option>Central</option>
              </select>
            </div>
            <div>
              <label className="text-xs font-semibold text-foreground/60 mb-1.5 block">Status</label>
              <select className="w-full bg-background border border-white/10 rounded-md text-sm p-2 text-foreground focus:ring-1 focus:ring-primary outline-none">
                <option>All Statuses</option>
                <option>Active</option>
                <option>In Progress</option>
                <option>Road Closed</option>
              </select>
            </div>
            <div className="pt-4 border-t border-white/5">
              <button className="w-full bg-primary hover:bg-primary/90 text-white font-medium text-sm py-2 rounded-md transition-colors shadow-lg shadow-primary/20">
                Apply Filters
              </button>
            </div>
          </div>
        </div>

        {/* MAP CONTAINER */}
        <div className="flex-1 relative rounded-xl overflow-hidden border border-white/5 shadow-2xl shadow-black/20 z-0 bg-[#0B1220]">
          <MapContainer 
            center={[12.9716, 77.5946]} // Bengaluru center
            zoom={12} 
            className="h-full w-full"
            zoomControl={false}
          >
            {/* Standard OpenStreetMap Tiles */}
            <TileLayer
              attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              className="map-tiles"
            />
            
            {events.filter(e => e.coordinates).map((incident) => (
              <Marker 
                key={incident.id} 
                position={incident.coordinates!}
                icon={createCustomIcon(incident.event_type, incident.priority)}
                eventHandlers={{
                  click: () => setSelectedIncident(incident),
                }}
              >
                <Popup className="custom-popup">
                  <div className="text-sm font-semibold mb-1">{incident.event_type}</div>
                  <div className="text-xs text-slate-600 mb-2">{incident.location}</div>
                  <div className="flex gap-2 text-[10px] font-bold">
                    <span className="bg-red-100 text-red-700 px-1.5 py-0.5 rounded">{incident.priority}</span>
                    <span className="bg-blue-100 text-blue-700 px-1.5 py-0.5 rounded">{incident.status}</span>
                  </div>
                </Popup>
              </Marker>
            ))}
          </MapContainer>

          {/* LAYER CONTROLS (PLACEHOLDERS) */}
          <div className="absolute top-4 right-4 flex flex-col gap-2 z-[400]">
            <div className="bg-card/80 backdrop-blur-xl border border-white/10 rounded-xl p-2 shadow-lg flex flex-col gap-1">
              <button className="p-2.5 bg-primary/20 text-primary rounded-lg transition-all" title="Traffic Layer"><MapIcon className="w-5 h-5" /></button>
              <div className="h-px bg-white/10 mx-2 my-1"></div>
              <button className="p-2.5 hover:bg-white/10 text-foreground/70 hover:text-warning rounded-lg transition-all" title="Heatmap"><ThermometerSun className="w-5 h-5" /></button>
              <button className="p-2.5 hover:bg-white/10 text-foreground/70 hover:text-blue-400 rounded-lg transition-all" title="Police Stations"><Shield className="w-5 h-5" /></button>
              <button className="p-2.5 hover:bg-white/10 text-foreground/70 hover:text-danger rounded-lg transition-all" title="Road Closures"><Layers className="w-5 h-5" /></button>
            </div>
          </div>
        </div>

        {/* RIGHT INCIDENT DETAILS PANEL */}
        {selectedIncident && (
          <div className="w-full lg:w-80 bg-card/40 backdrop-blur-md border border-white/5 rounded-xl flex flex-col shadow-lg shrink-0 animate-in slide-in-from-right-4 duration-300">
            <div className="p-4 border-b border-white/5 flex items-center justify-between bg-card/50">
              <h2 className="font-semibold text-foreground">Incident Details</h2>
              <button 
                onClick={() => setSelectedIncident(null)}
                className="p-1 hover:bg-white/10 rounded-md text-foreground/50 hover:text-foreground transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            
            <div className="p-5 flex-1 overflow-y-auto space-y-6">
              <div>
                <div className="flex gap-2 mb-3">
                  <span className={cn(
                    "text-[10px] uppercase tracking-widest px-2.5 py-0.5 rounded-md border font-bold",
                    selectedIncident.priority === 'Critical' ? 'bg-danger/10 text-danger border-danger/20' :
                    selectedIncident.priority === 'High' ? 'bg-warning/10 text-warning border-warning/20' :
                    'bg-success/10 text-success border-success/20'
                  )}>
                    {selectedIncident.priority} Priority
                  </span>
                  {selectedIncident.road_closure && (
                    <span className="text-[10px] uppercase tracking-widest px-2.5 py-0.5 rounded-md border font-bold bg-danger/10 text-danger border-danger/20">
                      Road Closed
                    </span>
                  )}
                </div>
                <h3 className="text-xl font-bold text-foreground mb-1">{selectedIncident.event_type}</h3>
                <p className="text-sm text-foreground/60">{selectedIncident.description}</p>
              </div>

              <div className="space-y-4">
                <div>
                  <p className="text-[10px] uppercase tracking-wider text-foreground/40 font-semibold mb-1">Location</p>
                  <p className="text-sm font-medium text-foreground">{selectedIncident.location}</p>
                  <p className="text-xs text-foreground/60">{selectedIncident.junction}</p>
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-[10px] uppercase tracking-wider text-foreground/40 font-semibold mb-1">Status</p>
                    <p className="text-sm font-medium text-foreground">{selectedIncident.status}</p>
                  </div>
                  <div>
                    <p className="text-[10px] uppercase tracking-wider text-foreground/40 font-semibold mb-1">Time</p>
                    <p className="text-sm font-medium text-foreground">{selectedIncident.start_time}</p>
                  </div>
                  <div>
                    <p className="text-[10px] uppercase tracking-wider text-foreground/40 font-semibold mb-1">Zone</p>
                    <p className="text-sm font-medium text-foreground">{selectedIncident.zone}</p>
                  </div>
                  <div>
                    <p className="text-[10px] uppercase tracking-wider text-foreground/40 font-semibold mb-1">Jurisdiction</p>
                    <p className="text-sm font-medium text-foreground">{selectedIncident.police_station}</p>
                  </div>
                </div>
                
                <div>
                  <p className="text-[10px] uppercase tracking-wider text-foreground/40 font-semibold mb-1">Coordinates</p>
                  <p className="text-xs font-mono text-foreground/60">
                    {selectedIncident.coordinates?.[0].toFixed(4)}, {selectedIncident.coordinates?.[1].toFixed(4)}
                  </p>
                </div>
              </div>

              <div className="pt-4 border-t border-white/5 space-y-2">
                <button className="w-full bg-primary hover:bg-primary/90 text-white font-medium text-sm py-2 rounded-md transition-colors shadow-lg shadow-primary/20">
                  Dispatch Unit
                </button>
                <button className="w-full bg-background border border-white/10 hover:bg-white/5 text-foreground font-medium text-sm py-2 rounded-md transition-colors">
                  Update Status
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

    </div>
  );
};

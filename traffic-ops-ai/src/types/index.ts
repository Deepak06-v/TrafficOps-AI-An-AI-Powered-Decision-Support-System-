export interface DashboardStats {
  id: number;
  title: string;
  value: string;
  trend: string;
  status: 'primary' | 'success' | 'warning' | 'danger';
  icon: string; // Storing string representation of icon for loose coupling
}

export interface TrafficIncident {
  id: number;
  event_type: string;
  event_cause: string;
  priority: 'Low' | 'Medium' | 'High' | 'Critical';
  start_time: string;
  resolved_time?: string;
  zone: string;
  status: 'Monitoring' | 'Dispatched' | 'In Progress' | 'Active' | 'Road Closed' | 'Ongoing' | 'Cleared';
  location: string;
  coordinates?: [number, number];
  police_station?: string;
  road_closure?: boolean;
  junction?: string;
  description?: string;
}

export interface Alert {
  id: number;
  title: string;
  desc: string;
  severity: 'primary' | 'warning' | 'danger';
  icon: string;
}

export interface AIInsight {
  id: number;
  text: string;
  action: string;
}

export interface TimelineEvent {
  time: string;
  event: string;
}

export interface ChartData {
  name: string;
  value: number;
}

export interface PredictionSummary {
  confidence: number;
  details: string;
}

export interface MapMarker {
  id: number;
  type: 'incident' | 'closure' | 'police';
  top: string;
  left: string;
  label: string;
}

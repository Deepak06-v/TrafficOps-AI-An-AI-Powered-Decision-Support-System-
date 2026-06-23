import { 
 type DashboardStats, 
  type TrafficIncident, 
  type Alert, 
  type AIInsight, 
  type TimelineEvent, 
  type ChartData,
  type MapMarker
} from '../types';

export const mockDashboardStats: DashboardStats[] = [
  { id: 1, title: "Today's Incidents", value: "26", trend: "+4%", status: "warning", icon: "AlertCircle" },
  { id: 2, title: "Active Events", value: "9", trend: "-2%", status: "success", icon: "Activity" },
  { id: 3, title: "Road Closures", value: "3", trend: "+1%", status: "danger", icon: "MapPin" },
  { id: 4, title: "High Priority Incidents", value: "6", trend: "+2", status: "danger", icon: "AlertTriangle" },
  { id: 5, title: "Average Resolution Time", value: "41m", trend: "-5m", status: "success", icon: "Clock" },
  { id: 6, title: "Congestion Index", value: "74%", trend: "+2.1%", status: "warning", icon: "TrendingUp" },
  { id: 7, title: "Prediction Confidence", value: "92%", trend: "+1.5%", status: "primary", icon: "Brain" },
];

export const trafficIncidents: TrafficIncident[] = [
  { id: 1001, event_type: "Vehicle Breakdown", event_cause: "Engine Failure", priority: "High", start_time: "10m ago", zone: "North", status: "Active", location: "Tumkur Road", coordinates: [13.0382, 77.5385], police_station: "Peenya Traffic PS", road_closure: false, junction: "Goraguntepalya", description: "Heavy vehicle breakdown causing multi-lane block." },
  { id: 1002, event_type: "Tree Fall", event_cause: "Heavy Rain", priority: "High", start_time: "25m ago", zone: "Central", status: "Road Closed", location: "Sadashivanagar", coordinates: [13.0068, 77.5816], police_station: "Sadashivanagar Traffic PS", road_closure: true, junction: "Bhashyam Circle", description: "Large tree uprooted due to strong winds, blocking all traffic." },
  { id: 1003, event_type: "Accident", event_cause: "Over-speeding", priority: "High", start_time: "1h ago", zone: "North", status: "Active", location: "Hebbal", coordinates: [13.0354, 77.5971], police_station: "Hebbal Traffic PS", road_closure: false, junction: "Hebbal Flyover Downramp", description: "Two car collision on the downramp towards Airport Road." },
  { id: 1004, event_type: "Road Maintenance", event_cause: "Scheduled Work", priority: "Medium", start_time: "2h ago", zone: "South", status: "Ongoing", location: "Lalbagh Main Road", coordinates: [12.9520, 77.5855], police_station: "Basavanagudi Traffic PS", road_closure: false, junction: "Minerva Circle", description: "Scheduled white-topping work in progress." },
  { id: 1005, event_type: "Public Gathering", event_cause: "Political Rally", priority: "Medium", start_time: "45m ago", zone: "South", status: "Monitoring", location: "HSR Layout", coordinates: [12.9121, 77.6446], police_station: "HSR Layout Traffic PS", road_closure: false, junction: "BDA Complex Junction", description: "Political rally gathering at the grounds, potential spillover." },
  { id: 1006, event_type: "Waterlogging", event_cause: "Poor Drainage", priority: "Critical", start_time: "30m ago", zone: "East", status: "Road Closed", location: "Outer Ring Road", coordinates: [12.9279, 77.6834], police_station: "Bellandur Traffic PS", road_closure: true, junction: "Eco Space Junction", description: "Severe waterlogging due to blocked drains, traffic at standstill." },
  { id: 1007, event_type: "VIP Movement", event_cause: "Protocol", priority: "High", start_time: "15m ago", zone: "Central", status: "Monitoring", location: "Vidhana Soudha", coordinates: [12.9796, 77.5906], police_station: "Cubbon Park Traffic PS", road_closure: true, junction: "KR Circle", description: "Zero traffic protocol initiated for VVIP movement." },
];

export const mockAIInsights: AIInsight[] = [
  { id: 1, text: "Vehicle breakdowns are increasing on Tumkur Road during evening peak hours. Recommend deploying one additional towing unit.", action: "Deploy Towing Unit" },
  { id: 2, text: "Tree fall incidents have resulted in temporary road closures. Recommend activating Diversion Route A.", action: "Activate Diversion" },
  { id: 3, text: "Hebbal corridor shows elevated congestion risk due to multiple active incidents.", action: "View Heatmap" },
  { id: 4, text: "Wilson Garden has experienced an increase in breakdown-related incidents over the past week.", action: "Review Analytics" },
];

export const mockAlerts: Alert[] = [
  { id: 1, title: "Road Closure", desc: "Sadashivanagar", severity: "danger", icon: "ShieldAlert" },
  { id: 2, title: "Vehicle Breakdown", desc: "Tumkur Road", severity: "warning", icon: "AlertCircle" },
  { id: 3, title: "Heavy Rain Warning", desc: "North Zone", severity: "primary", icon: "CloudRain" },
  { id: 4, title: "VIP Movement", desc: "Central Business District", severity: "warning", icon: "Car" },
  { id: 5, title: "Metro Delay", desc: "MG Road Station", severity: "warning", icon: "Clock" },
];

export const mockTimelineEvents: TimelineEvent[] = [
  { time: "06:00", event: "Shift Start" },
  { time: "08:30", event: "Morning Peak" },
  { time: "09:15", event: "Hebbal Accident" },
  { time: "11:00", event: "VIP Movement CBD" },
  { time: "14:20", event: "Tree Fall Sadashivanagar" },
  { time: "17:00", event: "Evening Peak" },
  { time: "18:45", event: "Rain Warning North" },
];

export const mockMapMarkers: MapMarker[] = [
  { id: 1, type: 'incident', top: '25%', left: '40%', label: 'Hebbal Accident' },
  { id: 2, type: 'closure', top: '45%', left: '48%', label: 'Sadashivanagar Tree Fall' },
  { id: 3, type: 'incident', top: '20%', left: '35%', label: 'Tumkur Road Breakdown' },
  { id: 4, type: 'police', top: '55%', left: '50%', label: 'CBD Station' },
  { id: 5, type: 'incident', top: '75%', left: '60%', label: 'HSR Layout Gathering' },
];

export const mockIncidentTypes: ChartData[] = [
  { name: 'Vehicle Breakdown', value: 42 },
  { name: 'Accident', value: 24 },
  { name: 'Road Maintenance', value: 14 },
  { name: 'Tree Fall', value: 10 },
  { name: 'Others', value: 10 },
];

export const mockPriorityDistribution: ChartData[] = [
  { name: 'High', value: 35 },
  { name: 'Medium', value: 45 },
  { name: 'Low', value: 20 },
];

export const mockIncidentsByZone: ChartData[] = [
  { name: 'North', value: 45 },
  { name: 'South', value: 30 },
  { name: 'East', value: 15 },
  { name: 'West', value: 10 },
  { name: 'Central', value: 25 },
];

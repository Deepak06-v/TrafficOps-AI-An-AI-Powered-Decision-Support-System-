import { 
  type DashboardStats, 
  type TrafficIncident, 
  type Alert, 
  type AIInsight, 
  type TimelineEvent, 
  type ChartData,
  type MapMarker
} from '../types';
import { 
  mockDashboardStats, 
  trafficIncidents, 
  mockAlerts, 
  mockAIInsights, 
  mockTimelineEvents, 
  mockMapMarkers,
  mockIncidentTypes,
  mockPriorityDistribution,
  mockIncidentsByZone
} from '../data/mockData';

// Simulate network delay
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export const dashboardService = {
  async getDashboardStats(): Promise<DashboardStats[]> {
    await delay(600);
    return mockDashboardStats;
  },

  async getRecentEvents(): Promise<TrafficIncident[]> {
    await delay(800);
    return trafficIncidents;
  },

  async getAlerts(): Promise<Alert[]> {
    await delay(700);
    return mockAlerts;
  },

  async getAIInsights(): Promise<AIInsight[]> {
    await delay(900);
    return mockAIInsights;
  },

  async getTimelineEvents(): Promise<TimelineEvent[]> {
    await delay(500);
    return mockTimelineEvents;
  },

  async getMapMarkers(): Promise<MapMarker[]> {
    await delay(600);
    return mockMapMarkers;
  },

  async getAnalytics(): Promise<{
    incidentTypes: ChartData[];
    priorityDistribution: ChartData[];
    incidentsByZone: ChartData[];
  }> {
    await delay(1000);
    return {
      incidentTypes: mockIncidentTypes,
      priorityDistribution: mockPriorityDistribution,
      incidentsByZone: mockIncidentsByZone
    };
  }
};

import { useState, useEffect } from 'react';
import { dashboardService } from '../services/dashboardService';
import { 
  type DashboardStats, 
  type TrafficIncident, 
  type Alert, 
  type AIInsight, 
  type TimelineEvent, 
  type MapMarker,
  type ChartData
} from '../types';

export interface DashboardData {
  stats: DashboardStats[];
  events: TrafficIncident[];
  alerts: Alert[];
  insights: AIInsight[];
  timeline: TimelineEvent[];
  mapMarkers: MapMarker[];
  analytics: {
    incidentTypes: ChartData[];
    priorityDistribution: ChartData[];
    incidentsByZone: ChartData[];
  } | null;
}

export const useDashboard = () => {
  const [data, setData] = useState<DashboardData>({
    stats: [],
    events: [],
    alerts: [],
    insights: [],
    timeline: [],
    mapMarkers: [],
    analytics: null
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        setLoading(true);
        setError(null);
        
        // Fetch all data concurrently
        const [
          stats, 
          events, 
          alerts, 
          insights, 
          timeline, 
          mapMarkers, 
          analytics
        ] = await Promise.all([
          dashboardService.getDashboardStats(),
          dashboardService.getRecentEvents(),
          dashboardService.getAlerts(),
          dashboardService.getAIInsights(),
          dashboardService.getTimelineEvents(),
          dashboardService.getMapMarkers(),
          dashboardService.getAnalytics()
        ]);

        setData({
          stats,
          events,
          alerts,
          insights,
          timeline,
          mapMarkers,
          analytics
        });
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to load dashboard data');
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

  return { data, loading, error };
};

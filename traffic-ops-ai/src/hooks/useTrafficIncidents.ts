import { useState, useEffect } from 'react';
import { incidentService } from '../services/incidentService';
import { type TrafficIncident } from '../types';

export const useTrafficIncidents = () => {
  const [incidents, setIncidents] = useState<TrafficIncident[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchIncidents = async () => {
      try {
        setLoading(true);
        setError(null);
        const data = await incidentService.getTrafficIncidents();
        setIncidents(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to load traffic incidents');
      } finally {
        setLoading(false);
      }
    };

    fetchIncidents();
  }, []);

  return { incidents, loading, error };
};

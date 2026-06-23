import { type TrafficIncident } from '../types';
import { trafficIncidents } from '../data/mockData';

const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export const incidentService = {
  async getTrafficIncidents(): Promise<TrafficIncident[]> {
    await delay(700);
    return trafficIncidents;
  }
};

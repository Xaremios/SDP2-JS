import type { Entity } from './common';
import type { User } from './user';

export interface Site extends Entity {
  active: boolean;
  name: string;
  box: string | null;
  city: string;
  country: string;
  street: string;
  streetnumber: number;
  zipcode: number;
  responsible: Pick<User, 'id' | 'firstname' | 'lastname' | 'role'>;
}

export interface MachineMetric {
  id: number;
  unitsProduced: number;
  downtimeHours: number;
}

export interface SiteMetric {
  date: number; // Unix timestamp in milliseconds (as received from backend)
  scrap: number;
  scrapPercentageChange: number;
  machines: MachineMetric[];
}

export interface SiteWithMetric {
  id: number;
  name: string;
  metrics: SiteMetric[];
}
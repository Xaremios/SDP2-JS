import type { Entity } from './common';
import type { maintenanceStatus } from '../utils/maintenanceStatus';
import type { User } from './user';
import type { Machine } from './machine';

export interface Maintenance extends Entity {
  endtime: string | null;
  maintenancedate: Date;
  reason: string;
  remarks: string | null;
  report: string | null;
  starttime: string;
  status: maintenanceStatus;
  machine_id: number;
  reporter_id: number;
  Machine?: Pick<Machine, 'code' | 'name'>;
  User?: Pick<User, 'firstname' | 'lastname'>;
}

import type { Entity } from './common';
import type { maintenanceStatus } from '../utils/maintenanceStatus';
import type { User } from './user';
import type { Machine } from './machine';

export interface Maintenance extends Entity {
  endtime: string | null;
  maintenancedate: Date | null;
  reason: string | null;
  remarks: string | null;
  report: string | null;
  starttime: string | null;
  status: maintenanceStatus;
  machine_id: number | null;
  reporter_id: number | null;
  Machine?: Pick<Machine, 'code' | 'name'> | null;
  User?: Pick<User, 'firstname' | 'lastname'> | null;
}

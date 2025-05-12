import type { Entity } from './common';
import type { machineStatus } from '../utils/machineStatus';
import type { productionStatus } from '../utils/productionStatus';
import type { User } from './user';
import type { Site } from './site';

export interface Machine extends Entity {
  name: string;
  code: string;
  productinfo: string;
  status: machineStatus;
  productionstatus: productionStatus;
  last_downtime: string;
  Site: Pick<Site, 'id' | 'name' | 'box' | 'city' | 'street' | 'streetnumber' | 'zipcode' | 'responsible' >;
  technician: Pick<User, 'id' | 'firstname' | 'lastname' | 'role'>;
  active: boolean;
  image: string | null;
  image_name: string | null;
  x: number | null;
  y: number | null;
}

export interface MachineMetricWithDate {
  date: number;
  unitsProduced: number;
  downtimeHours: number;
}

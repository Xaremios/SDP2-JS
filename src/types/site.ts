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

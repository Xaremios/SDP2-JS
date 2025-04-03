import type { Entity } from './common';

export interface User extends Entity {
  active: boolean;
  dob: Date;
  email: string;
  firstname: string;
  lastname: string;
  password: string;
  role: string;
  phone: string | null;
  box: string | null;
  city: string;
  country: string;
  street: string;
  streetnumber: number;
  zipcode: number;
  site_id: number | null;
}

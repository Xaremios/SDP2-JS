import {Site} from '@/types/site.ts';
import {Entity} from '@/types/common.ts';

export interface Notif extends Entity {
  description: string;
  timestamp: Date;
  title: string;
  variables?: Record<string, string>;
  isRead: boolean;
  isNew: boolean;
  site_id: number;
  Site?: Pick<Site, 'name' | 'city' | 'country' | 'street' | 'streetnumber' | 'zipcode' | 'responsible'>;
}
export const roles = [
  'SUPER_ADMIN',
  'OWNER',
  'MANAGER',
  'WAITER',
  'CHEF',
  'CASHIER',
  'CUSTOMER',
] as const;

export type RoleName = (typeof roles)[number];
export type OrderStatus =
  | 'DRAFT'
  | 'PENDING'
  | 'CONFIRMED'
  | 'PREPARING'
  | 'READY'
  | 'SERVED'
  | 'COMPLETED'
  | 'CANCELLED';

export interface RestaurantSummary {
  id: string;
  name: string;
  slug: string;
  currency: string;
}
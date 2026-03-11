export type UserRole = 'admin' | 'manager' | 'user';
export type OrderStatus = 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled';
export type ThemeMode = 'light' | 'dark';

export interface Tenant {
  id: string;
  name: string;
  slug: string;
  primaryColor: string;
  logo: string;
  industry: string;
}

export interface User {
  id: string;
  tenantId: string;
  email: string;
  name: string;
  role: UserRole;
  avatar: string;
  createdAt: string;
}

export interface Customer {
  id: string;
  tenantId: string;
  name: string;
  email: string;
  phone: string;
  company: string;
  status: 'active' | 'inactive';
  totalOrders: number;
  totalSpent: number;
  createdAt: string;
}

export interface Order {
  id: string;
  tenantId: string;
  customerId: string;
  customerName: string;
  product: string;
  amount: number;
  status: OrderStatus;
  createdAt: string;
  updatedAt: string;
}

export interface RevenueData {
  month: string;
  revenue: number;
  orders: number;
}

export interface KPIData {
  totalRevenue: number;
  totalCustomers: number;
  totalOrders: number;
  avgOrderValue: number;
  revenueGrowth: number;
  customerGrowth: number;
}

export interface AuthState {
  user: User | null;
  tenant: Tenant | null;
  isAuthenticated: boolean;
  isLoading: boolean;
}

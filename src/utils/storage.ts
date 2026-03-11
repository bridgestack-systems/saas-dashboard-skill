import type { Customer, Order, User } from '../types';
import { CUSTOMERS, ORDERS, USERS } from './mockData';

const KEYS = {
  CUSTOMERS: (tenantId: string) => `saas_customers_${tenantId}`,
  ORDERS: (tenantId: string) => `saas_orders_${tenantId}`,
  AUTH: 'saas_auth',
  THEME: 'saas_theme',
};

function getItem<T>(key: string, fallback: T): T {
  try {
    const item = localStorage.getItem(key);
    return item ? JSON.parse(item) : fallback;
  } catch {
    return fallback;
  }
}

function setItem<T>(key: string, value: T): void {
  localStorage.setItem(key, JSON.stringify(value));
}

// Seed localStorage with mock data if not already present
export function seedTenantData(tenantId: string): void {
  const customersKey = KEYS.CUSTOMERS(tenantId);
  const ordersKey = KEYS.ORDERS(tenantId);

  if (!localStorage.getItem(customersKey)) {
    const tenantCustomers = CUSTOMERS.filter((c) => c.tenantId === tenantId);
    setItem(customersKey, tenantCustomers);
  }
  if (!localStorage.getItem(ordersKey)) {
    const tenantOrders = ORDERS.filter((o) => o.tenantId === tenantId);
    setItem(ordersKey, tenantOrders);
  }
}

// Customers
export function getCustomers(tenantId: string): Customer[] {
  return getItem<Customer[]>(KEYS.CUSTOMERS(tenantId), []);
}

export function saveCustomers(tenantId: string, customers: Customer[]): void {
  setItem(KEYS.CUSTOMERS(tenantId), customers);
}

export function addCustomer(tenantId: string, customer: Omit<Customer, 'id' | 'tenantId' | 'createdAt' | 'totalOrders' | 'totalSpent'>): Customer {
  const customers = getCustomers(tenantId);
  const newCustomer: Customer = {
    ...customer,
    id: `c_${Date.now()}`,
    tenantId,
    totalOrders: 0,
    totalSpent: 0,
    createdAt: new Date().toISOString().split('T')[0],
  };
  saveCustomers(tenantId, [...customers, newCustomer]);
  return newCustomer;
}

export function updateCustomer(tenantId: string, id: string, updates: Partial<Customer>): Customer | null {
  const customers = getCustomers(tenantId);
  const idx = customers.findIndex((c) => c.id === id);
  if (idx === -1) return null;
  customers[idx] = { ...customers[idx], ...updates };
  saveCustomers(tenantId, customers);
  return customers[idx];
}

export function deleteCustomer(tenantId: string, id: string): boolean {
  const customers = getCustomers(tenantId);
  const filtered = customers.filter((c) => c.id !== id);
  if (filtered.length === customers.length) return false;
  saveCustomers(tenantId, filtered);
  return true;
}

// Orders
export function getOrders(tenantId: string): Order[] {
  return getItem<Order[]>(KEYS.ORDERS(tenantId), []);
}

export function saveOrders(tenantId: string, orders: Order[]): void {
  setItem(KEYS.ORDERS(tenantId), orders);
}

export function updateOrderStatus(tenantId: string, orderId: string, status: Order['status']): Order | null {
  const orders = getOrders(tenantId);
  const idx = orders.findIndex((o) => o.id === orderId);
  if (idx === -1) return null;
  orders[idx] = { ...orders[idx], status, updatedAt: new Date().toISOString().split('T')[0] };
  saveOrders(tenantId, orders);
  return orders[idx];
}

// Auth persistence
export function getStoredAuth(): { userId: string; tenantId: string } | null {
  return getItem(KEYS.AUTH, null);
}

export function setStoredAuth(userId: string, tenantId: string): void {
  setItem(KEYS.AUTH, { userId, tenantId });
}

export function clearStoredAuth(): void {
  localStorage.removeItem(KEYS.AUTH);
}

// Theme
export function getStoredTheme(): 'light' | 'dark' {
  return getItem<'light' | 'dark'>(KEYS.THEME, 'light');
}

export function setStoredTheme(theme: 'light' | 'dark'): void {
  setItem(KEYS.THEME, theme);
}

// Get user by id
export function getUserById(id: string): User | undefined {
  return USERS.find((u) => u.id === id);
}

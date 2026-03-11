import type { Tenant, User, Customer, Order, RevenueData } from '../types';

export const TENANTS: Tenant[] = [
  {
    id: 'tenant-a',
    name: 'Apex Solutions',
    slug: 'apex',
    primaryColor: '#0ea5e9',
    logo: 'A',
    industry: 'Technology',
  },
  {
    id: 'tenant-b',
    name: 'Bloom Retail',
    slug: 'bloom',
    primaryColor: '#10b981',
    logo: 'B',
    industry: 'E-Commerce',
  },
  {
    id: 'tenant-c',
    name: 'Crest Finance',
    slug: 'crest',
    primaryColor: '#8b5cf6',
    logo: 'C',
    industry: 'Finance',
  },
];

export const USERS: User[] = [
  // Apex Solutions users
  { id: 'u1', tenantId: 'tenant-a', email: 'admin@apex.com', name: 'Alex Morgan', role: 'admin', avatar: 'AM', createdAt: '2023-01-15' },
  { id: 'u2', tenantId: 'tenant-a', email: 'manager@apex.com', name: 'Sam Chen', role: 'manager', avatar: 'SC', createdAt: '2023-02-20' },
  { id: 'u3', tenantId: 'tenant-a', email: 'user@apex.com', name: 'Jamie Lee', role: 'user', avatar: 'JL', createdAt: '2023-03-10' },
  // Bloom Retail users
  { id: 'u4', tenantId: 'tenant-b', email: 'admin@bloom.com', name: 'Taylor Rose', role: 'admin', avatar: 'TR', createdAt: '2023-01-20' },
  { id: 'u5', tenantId: 'tenant-b', email: 'manager@bloom.com', name: 'Jordan Park', role: 'manager', avatar: 'JP', createdAt: '2023-02-14' },
  // Crest Finance users
  { id: 'u6', tenantId: 'tenant-c', email: 'admin@crest.com', name: 'Riley Quinn', role: 'admin', avatar: 'RQ', createdAt: '2023-01-10' },
  { id: 'u7', tenantId: 'tenant-c', email: 'user@crest.com', name: 'Casey Brooks', role: 'user', avatar: 'CB', createdAt: '2023-04-05' },
];

export const CUSTOMERS: Customer[] = [
  // Apex Solutions customers
  { id: 'c1', tenantId: 'tenant-a', name: 'Quantum Labs', email: 'contact@quantum.io', phone: '+1-555-0101', company: 'Quantum Labs Inc.', status: 'active', totalOrders: 12, totalSpent: 48500, createdAt: '2023-02-01' },
  { id: 'c2', tenantId: 'tenant-a', name: 'Nova Systems', email: 'info@novasys.com', phone: '+1-555-0102', company: 'Nova Systems Ltd.', status: 'active', totalOrders: 8, totalSpent: 32000, createdAt: '2023-03-15' },
  { id: 'c3', tenantId: 'tenant-a', name: 'Orbit Tech', email: 'hello@orbittech.co', phone: '+1-555-0103', company: 'Orbit Technologies', status: 'inactive', totalOrders: 3, totalSpent: 9800, createdAt: '2023-04-20' },
  { id: 'c4', tenantId: 'tenant-a', name: 'Stellar Corp', email: 'admin@stellar.com', phone: '+1-555-0104', company: 'Stellar Corporation', status: 'active', totalOrders: 15, totalSpent: 67200, createdAt: '2023-01-10' },
  { id: 'c5', tenantId: 'tenant-a', name: 'Nexus Digital', email: 'team@nexusdigital.io', phone: '+1-555-0105', company: 'Nexus Digital LLC', status: 'active', totalOrders: 6, totalSpent: 24100, createdAt: '2023-05-05' },
  // Bloom Retail customers
  { id: 'c6', tenantId: 'tenant-b', name: 'Sara Mitchell', email: 'sara.m@email.com', phone: '+1-555-0201', company: 'Self-employed', status: 'active', totalOrders: 24, totalSpent: 3200, createdAt: '2023-01-28' },
  { id: 'c7', tenantId: 'tenant-b', name: 'Marcus Johnson', email: 'marcus.j@email.com', phone: '+1-555-0202', company: 'Johnson Boutique', status: 'active', totalOrders: 18, totalSpent: 2750, createdAt: '2023-02-12' },
  { id: 'c8', tenantId: 'tenant-b', name: 'Elena Russo', email: 'elena.r@email.com', phone: '+1-555-0203', company: 'Russo & Co', status: 'active', totalOrders: 31, totalSpent: 5400, createdAt: '2022-12-05' },
  { id: 'c9', tenantId: 'tenant-b', name: 'David Kim', email: 'd.kim@email.com', phone: '+1-555-0204', company: 'Kim Imports', status: 'inactive', totalOrders: 7, totalSpent: 890, createdAt: '2023-06-01' },
  { id: 'c10', tenantId: 'tenant-b', name: 'Lisa Chen', email: 'lisa.c@email.com', phone: '+1-555-0205', company: 'Chen Market', status: 'active', totalOrders: 42, totalSpent: 6800, createdAt: '2022-11-15' },
  // Crest Finance customers
  { id: 'c11', tenantId: 'tenant-c', name: 'Pinnacle Group', email: 'cfo@pinnacle.com', phone: '+1-555-0301', company: 'Pinnacle Holdings', status: 'active', totalOrders: 5, totalSpent: 125000, createdAt: '2023-01-05' },
  { id: 'c12', tenantId: 'tenant-c', name: 'Meridian Capital', email: 'invest@meridian.fin', phone: '+1-555-0302', company: 'Meridian Capital Partners', status: 'active', totalOrders: 8, totalSpent: 200000, createdAt: '2023-02-18' },
  { id: 'c13', tenantId: 'tenant-c', name: 'Vantage Ventures', email: 'hello@vantage.vc', phone: '+1-555-0303', company: 'Vantage Ventures LLC', status: 'active', totalOrders: 4, totalSpent: 88000, createdAt: '2023-04-10' },
  { id: 'c14', tenantId: 'tenant-c', name: 'Atlas Investments', email: 'contact@atlas-inv.com', phone: '+1-555-0304', company: 'Atlas Investment Group', status: 'inactive', totalOrders: 2, totalSpent: 45000, createdAt: '2023-05-22' },
];

export const ORDERS: Order[] = [
  // Apex Solutions orders
  { id: 'o1', tenantId: 'tenant-a', customerId: 'c1', customerName: 'Quantum Labs', product: 'Enterprise License', amount: 12000, status: 'delivered', createdAt: '2024-01-05', updatedAt: '2024-01-10' },
  { id: 'o2', tenantId: 'tenant-a', customerId: 'c2', customerName: 'Nova Systems', product: 'Pro Plan (Annual)', amount: 8400, status: 'processing', createdAt: '2024-01-12', updatedAt: '2024-01-13' },
  { id: 'o3', tenantId: 'tenant-a', customerId: 'c4', customerName: 'Stellar Corp', product: 'Custom Integration', amount: 25000, status: 'shipped', createdAt: '2024-01-18', updatedAt: '2024-01-20' },
  { id: 'o4', tenantId: 'tenant-a', customerId: 'c5', customerName: 'Nexus Digital', product: 'Starter Plan', amount: 1200, status: 'pending', createdAt: '2024-01-22', updatedAt: '2024-01-22' },
  { id: 'o5', tenantId: 'tenant-a', customerId: 'c1', customerName: 'Quantum Labs', product: 'Support Package', amount: 3600, status: 'delivered', createdAt: '2024-01-28', updatedAt: '2024-02-02' },
  { id: 'o6', tenantId: 'tenant-a', customerId: 'c3', customerName: 'Orbit Tech', product: 'Basic License', amount: 2400, status: 'cancelled', createdAt: '2024-02-01', updatedAt: '2024-02-03' },
  { id: 'o7', tenantId: 'tenant-a', customerId: 'c4', customerName: 'Stellar Corp', product: 'Data Analytics Module', amount: 6800, status: 'processing', createdAt: '2024-02-10', updatedAt: '2024-02-11' },
  // Bloom Retail orders
  { id: 'o8', tenantId: 'tenant-b', customerId: 'c6', customerName: 'Sara Mitchell', product: 'Summer Collection Bundle', amount: 245, status: 'delivered', createdAt: '2024-01-08', updatedAt: '2024-01-12' },
  { id: 'o9', tenantId: 'tenant-b', customerId: 'c8', customerName: 'Elena Russo', product: 'Luxury Accessories Set', amount: 580, status: 'shipped', createdAt: '2024-01-15', updatedAt: '2024-01-17' },
  { id: 'o10', tenantId: 'tenant-b', customerId: 'c10', customerName: 'Lisa Chen', product: 'Wholesale Fashion Pack', amount: 1200, status: 'processing', createdAt: '2024-01-20', updatedAt: '2024-01-21' },
  { id: 'o11', tenantId: 'tenant-b', customerId: 'c7', customerName: 'Marcus Johnson', product: 'Spring Essentials Box', amount: 320, status: 'pending', createdAt: '2024-01-25', updatedAt: '2024-01-25' },
  { id: 'o12', tenantId: 'tenant-b', customerId: 'c6', customerName: 'Sara Mitchell', product: 'Accessories Bundle', amount: 145, status: 'delivered', createdAt: '2024-02-05', updatedAt: '2024-02-08' },
  // Crest Finance orders
  { id: 'o13', tenantId: 'tenant-c', customerId: 'c11', customerName: 'Pinnacle Group', product: 'Portfolio Management Q1', amount: 28000, status: 'delivered', createdAt: '2024-01-03', updatedAt: '2024-01-15' },
  { id: 'o14', tenantId: 'tenant-c', customerId: 'c12', customerName: 'Meridian Capital', product: 'Risk Assessment Report', amount: 45000, status: 'processing', createdAt: '2024-01-20', updatedAt: '2024-01-22' },
  { id: 'o15', tenantId: 'tenant-c', customerId: 'c13', customerName: 'Vantage Ventures', product: 'Due Diligence Package', amount: 18500, status: 'pending', createdAt: '2024-02-01', updatedAt: '2024-02-01' },
  { id: 'o16', tenantId: 'tenant-c', customerId: 'c11', customerName: 'Pinnacle Group', product: 'Compliance Audit', amount: 12000, status: 'shipped', createdAt: '2024-02-08', updatedAt: '2024-02-10' },
];

export const REVENUE_DATA: Record<string, RevenueData[]> = {
  'tenant-a': [
    { month: 'Jul', revenue: 28000, orders: 18 },
    { month: 'Aug', revenue: 32000, orders: 22 },
    { month: 'Sep', revenue: 27500, orders: 19 },
    { month: 'Oct', revenue: 35000, orders: 25 },
    { month: 'Nov', revenue: 41000, orders: 30 },
    { month: 'Dec', revenue: 38500, orders: 28 },
    { month: 'Jan', revenue: 45000, orders: 32 },
    { month: 'Feb', revenue: 52000, orders: 38 },
  ],
  'tenant-b': [
    { month: 'Jul', revenue: 8200, orders: 95 },
    { month: 'Aug', revenue: 9800, orders: 112 },
    { month: 'Sep', revenue: 11200, orders: 128 },
    { month: 'Oct', revenue: 10500, orders: 118 },
    { month: 'Nov', revenue: 14800, orders: 167 },
    { month: 'Dec', revenue: 18200, orders: 205 },
    { month: 'Jan', revenue: 12400, orders: 140 },
    { month: 'Feb', revenue: 13800, orders: 155 },
  ],
  'tenant-c': [
    { month: 'Jul', revenue: 125000, orders: 5 },
    { month: 'Aug', revenue: 148000, orders: 6 },
    { month: 'Sep', revenue: 132000, orders: 5 },
    { month: 'Oct', revenue: 165000, orders: 7 },
    { month: 'Nov', revenue: 180000, orders: 8 },
    { month: 'Dec', revenue: 195000, orders: 8 },
    { month: 'Jan', revenue: 210000, orders: 9 },
    { month: 'Feb', revenue: 228000, orders: 10 },
  ],
};

export const DEMO_CREDENTIALS: Record<string, { email: string; password: string; userId: string }[]> = {
  'tenant-a': [
    { email: 'admin@apex.com', password: 'admin123', userId: 'u1' },
    { email: 'manager@apex.com', password: 'manager123', userId: 'u2' },
    { email: 'user@apex.com', password: 'user123', userId: 'u3' },
  ],
  'tenant-b': [
    { email: 'admin@bloom.com', password: 'admin123', userId: 'u4' },
    { email: 'manager@bloom.com', password: 'manager123', userId: 'u5' },
  ],
  'tenant-c': [
    { email: 'admin@crest.com', password: 'admin123', userId: 'u6' },
    { email: 'user@crest.com', password: 'user123', userId: 'u7' },
  ],
};

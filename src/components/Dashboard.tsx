import React, { useMemo } from 'react';
import {
  AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend,
} from 'recharts';
import { TrendingUp, TrendingDown, Users, ShoppingCart, DollarSign, Activity } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { getCustomers, getOrders } from '../utils/storage';
import { REVENUE_DATA } from '../utils/mockData';

const STATUS_COLORS: Record<string, string> = {
  pending: '#f59e0b',
  processing: '#3b82f6',
  shipped: '#8b5cf6',
  delivered: '#10b981',
  cancelled: '#ef4444',
};

function KPICard({
  title, value, change, icon: Icon, color, prefix = '',
}: {
  title: string;
  value: string;
  change: number;
  icon: React.ElementType;
  color: string;
  prefix?: string;
}) {
  const isPositive = change >= 0;
  return (
    <div className="bg-white dark:bg-slate-900 rounded-xl p-5 border border-slate-200 dark:border-slate-800 shadow-sm">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm text-slate-500 dark:text-slate-400 font-medium">{title}</p>
          <p className="text-2xl font-bold text-slate-900 dark:text-white mt-1">
            {prefix}{value}
          </p>
        </div>
        <div className="w-10 h-10 rounded-lg flex items-center justify-center" style={{ backgroundColor: `${color}20` }}>
          <Icon className="w-5 h-5" style={{ color }} />
        </div>
      </div>
      <div className="flex items-center gap-1 mt-3">
        {isPositive ? (
          <TrendingUp className="w-3.5 h-3.5 text-emerald-500" />
        ) : (
          <TrendingDown className="w-3.5 h-3.5 text-red-500" />
        )}
        <span className={`text-xs font-semibold ${isPositive ? 'text-emerald-500' : 'text-red-500'}`}>
          {isPositive ? '+' : ''}{change}%
        </span>
        <span className="text-xs text-slate-400 dark:text-slate-500">vs last month</span>
      </div>
    </div>
  );
}

function formatCurrency(n: number): string {
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(1)}M`;
  if (n >= 1_000) return `${(n / 1_000).toFixed(1)}K`;
  return n.toString();
}

const CustomTooltip = ({ active, payload, label, prefix = '' }: {
  active?: boolean;
  payload?: Array<{ value: number; name: string; color: string }>;
  label?: string;
  prefix?: string;
}) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg shadow-lg p-3 text-sm">
        <p className="font-semibold text-slate-700 dark:text-slate-200 mb-1">{label}</p>
        {payload.map((p) => (
          <p key={p.name} style={{ color: p.color }}>
            {p.name}: {prefix}{typeof p.value === 'number' ? (prefix === '$' ? formatCurrency(p.value) : p.value) : p.value}
          </p>
        ))}
      </div>
    );
  }
  return null;
};

export default function Dashboard() {
  const { user, tenant } = useAuth();
  if (!user || !tenant) return null;

  const customers = useMemo(() => getCustomers(tenant.id), [tenant.id]);
  const orders = useMemo(() => getOrders(tenant.id), [tenant.id]);
  const revenueData = REVENUE_DATA[tenant.id] ?? [];

  const totalRevenue = revenueData.reduce((s, d) => s + d.revenue, 0);
  const lastMonth = revenueData[revenueData.length - 1]?.revenue ?? 0;
  const prevMonth = revenueData[revenueData.length - 2]?.revenue ?? 1;
  const revenueGrowth = Math.round(((lastMonth - prevMonth) / prevMonth) * 100);

  const activeCustomers = customers.filter((c) => c.status === 'active').length;
  const totalOrders = orders.length;
  const avgOrderValue = orders.length > 0 ? Math.round(orders.reduce((s, o) => s + o.amount, 0) / orders.length) : 0;

  const orderStatusData = Object.entries(
    orders.reduce<Record<string, number>>((acc, o) => {
      acc[o.status] = (acc[o.status] ?? 0) + 1;
      return acc;
    }, {})
  ).map(([name, value]) => ({ name, value }));

  const recentOrders = [...orders]
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
    .slice(0, 5);

  const color = tenant.primaryColor;

  return (
    <div className="space-y-6">
      {/* Page title */}
      <div>
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Dashboard</h1>
        <p className="text-sm text-slate-500 dark:text-slate-400 mt-0.5">
          Welcome back, {user.name.split(' ')[0]}! Here's what's happening.
        </p>
      </div>

      {/* KPI cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <KPICard
          title="Total Revenue"
          value={formatCurrency(totalRevenue)}
          change={revenueGrowth}
          icon={DollarSign}
          color={color}
          prefix="$"
        />
        <KPICard
          title="Active Customers"
          value={activeCustomers.toString()}
          change={8}
          icon={Users}
          color="#10b981"
        />
        <KPICard
          title="Total Orders"
          value={totalOrders.toString()}
          change={12}
          icon={ShoppingCart}
          color="#8b5cf6"
        />
        <KPICard
          title="Avg. Order Value"
          value={formatCurrency(avgOrderValue)}
          change={-3}
          icon={Activity}
          color="#f59e0b"
          prefix="$"
        />
      </div>

      {/* Charts row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Revenue chart (2/3 width) */}
        <div className="lg:col-span-2 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-5 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-base font-semibold text-slate-900 dark:text-white">Revenue Overview</h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">Monthly revenue trend</p>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={220}>
            <AreaChart data={revenueData} margin={{ top: 5, right: 5, bottom: 0, left: 0 }}>
              <defs>
                <linearGradient id="revGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor={color} stopOpacity={0.2} />
                  <stop offset="95%" stopColor={color} stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" className="dark:stroke-slate-700" />
              <XAxis dataKey="month" tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} tickFormatter={(v) => `$${formatCurrency(v)}`} />
              <Tooltip content={<CustomTooltip prefix="$" />} />
              <Area type="monotone" dataKey="revenue" name="Revenue" stroke={color} strokeWidth={2} fill="url(#revGrad)" dot={{ r: 3, fill: color }} />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Order status pie (1/3 width) */}
        <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-5 shadow-sm">
          <h2 className="text-base font-semibold text-slate-900 dark:text-white mb-1">Order Status</h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mb-4">Current distribution</p>
          <ResponsiveContainer width="100%" height={180}>
            <PieChart>
              <Pie data={orderStatusData} cx="50%" cy="50%" innerRadius={50} outerRadius={75} dataKey="value" paddingAngle={3}>
                {orderStatusData.map((entry) => (
                  <Cell key={entry.name} fill={STATUS_COLORS[entry.name] ?? '#94a3b8'} />
                ))}
              </Pie>
              <Tooltip formatter={(v, n) => [v, String(n).charAt(0).toUpperCase() + String(n).slice(1)]} />
            </PieChart>
          </ResponsiveContainer>
          <div className="space-y-1.5 mt-2">
            {orderStatusData.map((entry) => (
              <div key={entry.name} className="flex items-center justify-between text-xs">
                <span className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full" style={{ backgroundColor: STATUS_COLORS[entry.name] ?? '#94a3b8' }} />
                  <span className="text-slate-600 dark:text-slate-400 capitalize">{entry.name}</span>
                </span>
                <span className="font-medium text-slate-900 dark:text-white">{entry.value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Orders bar chart + recent orders */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Monthly orders bar chart */}
        <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-5 shadow-sm">
          <h2 className="text-base font-semibold text-slate-900 dark:text-white mb-1">Monthly Orders</h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mb-4">Order volume by month</p>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={revenueData} margin={{ top: 5, right: 5, bottom: 0, left: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" className="dark:stroke-slate-700" />
              <XAxis dataKey="month" tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
              <Tooltip content={<CustomTooltip />} />
              <Bar dataKey="orders" name="Orders" fill={color} radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Recent orders */}
        <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-5 shadow-sm">
          <h2 className="text-base font-semibold text-slate-900 dark:text-white mb-4">Recent Orders</h2>
          <div className="space-y-3">
            {recentOrders.map((order) => (
              <div key={order.id} className="flex items-center justify-between">
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-medium text-slate-900 dark:text-white truncate">{order.product}</p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">{order.customerName} · {order.createdAt}</p>
                </div>
                <div className="flex items-center gap-3 ml-4 flex-shrink-0">
                  <span
                    className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium capitalize"
                    style={{
                      backgroundColor: `${STATUS_COLORS[order.status]}20`,
                      color: STATUS_COLORS[order.status],
                    }}
                  >
                    {order.status}
                  </span>
                  <span className="text-sm font-semibold text-slate-900 dark:text-white">${order.amount.toLocaleString()}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

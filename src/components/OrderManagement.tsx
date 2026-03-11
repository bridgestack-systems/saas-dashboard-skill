import React, { useState, useMemo } from 'react';
import { Search, ChevronDown, Package, Clock, Truck, CheckCircle, XCircle, RefreshCw } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { getOrders, updateOrderStatus } from '../utils/storage';
import type { Order, OrderStatus } from '../types';

const STATUS_CONFIG: Record<OrderStatus, { label: string; icon: React.ElementType; bg: string; text: string }> = {
  pending: { label: 'Pending', icon: Clock, bg: 'bg-amber-100 dark:bg-amber-900/30', text: 'text-amber-700 dark:text-amber-400' },
  processing: { label: 'Processing', icon: RefreshCw, bg: 'bg-blue-100 dark:bg-blue-900/30', text: 'text-blue-700 dark:text-blue-400' },
  shipped: { label: 'Shipped', icon: Truck, bg: 'bg-purple-100 dark:bg-purple-900/30', text: 'text-purple-700 dark:text-purple-400' },
  delivered: { label: 'Delivered', icon: CheckCircle, bg: 'bg-emerald-100 dark:bg-emerald-900/30', text: 'text-emerald-700 dark:text-emerald-400' },
  cancelled: { label: 'Cancelled', icon: XCircle, bg: 'bg-red-100 dark:bg-red-900/30', text: 'text-red-700 dark:text-red-400' },
};

const STATUS_FLOW: Record<OrderStatus, OrderStatus[]> = {
  pending: ['processing', 'cancelled'],
  processing: ['shipped', 'cancelled'],
  shipped: ['delivered'],
  delivered: [],
  cancelled: [],
};

function StatusBadge({ status }: { status: OrderStatus }) {
  const cfg = STATUS_CONFIG[status];
  const Icon = cfg.icon;
  return (
    <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium ${cfg.bg} ${cfg.text}`}>
      <Icon className="w-3 h-3" />
      {cfg.label}
    </span>
  );
}

const TIMELINE_STEPS: OrderStatus[] = ['pending', 'processing', 'shipped', 'delivered'];

function OrderTimeline({ status }: { status: OrderStatus }) {
  const isCancelled = status === 'cancelled';
  const currentIdx = TIMELINE_STEPS.indexOf(status);

  return (
    <div className="flex items-center gap-1 mt-2">
      {TIMELINE_STEPS.map((step, idx) => {
        const done = !isCancelled && idx <= currentIdx;
        const cfg = STATUS_CONFIG[step];
        return (
          <React.Fragment key={step}>
            <div className={`flex flex-col items-center`}>
              <div className={`w-5 h-5 rounded-full flex items-center justify-center ${
                done ? 'bg-emerald-500' : isCancelled ? 'bg-red-200 dark:bg-red-800' : 'bg-slate-200 dark:bg-slate-700'
              }`}>
                {done && <CheckCircle className="w-3.5 h-3.5 text-white" />}
                {isCancelled && <XCircle className="w-3.5 h-3.5 text-red-500" />}
              </div>
              <span className="text-[9px] text-slate-500 dark:text-slate-400 mt-0.5 capitalize">{cfg.label}</span>
            </div>
            {idx < TIMELINE_STEPS.length - 1 && (
              <div className={`flex-1 h-0.5 mb-4 ${
                done && idx < currentIdx ? 'bg-emerald-500' : 'bg-slate-200 dark:bg-slate-700'
              }`} />
            )}
          </React.Fragment>
        );
      })}
    </div>
  );
}

export default function OrderManagement() {
  const { user, tenant } = useAuth();
  const [orders, setOrders] = useState<Order[]>(() =>
    tenant ? getOrders(tenant.id) : []
  );
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<OrderStatus | 'all'>('all');
  const [updatingId, setUpdatingId] = useState<string | null>(null);
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const canEdit = user?.role === 'admin' || user?.role === 'manager';

  const filtered = useMemo(() => {
    const q = search.toLowerCase();
    return orders
      .filter((o) =>
        (statusFilter === 'all' || o.status === statusFilter) &&
        (o.customerName.toLowerCase().includes(q) ||
          o.product.toLowerCase().includes(q) ||
          o.id.toLowerCase().includes(q))
      )
      .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  }, [orders, search, statusFilter]);

  const handleStatusUpdate = async (orderId: string, newStatus: OrderStatus) => {
    if (!tenant) return;
    setUpdatingId(orderId);
    await new Promise((r) => setTimeout(r, 400));
    const updated = updateOrderStatus(tenant.id, orderId, newStatus);
    if (updated) setOrders((os) => os.map((o) => (o.id === orderId ? updated : o)));
    setUpdatingId(null);
  };

  const counts = useMemo(
    () => orders.reduce<Record<string, number>>((acc, o) => { acc[o.status] = (acc[o.status] ?? 0) + 1; return acc; }, {}),
    [orders]
  );

  return (
    <div className="space-y-5">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Orders</h1>
        <p className="text-sm text-slate-500 dark:text-slate-400 mt-0.5">{orders.length} total orders</p>
      </div>

      {/* Status filter tabs */}
      <div className="flex gap-2 overflow-x-auto pb-1">
        {(['all', ...Object.keys(STATUS_CONFIG)] as ('all' | OrderStatus)[]).map((s) => {
          const active = statusFilter === s;
          const cfg = s !== 'all' ? STATUS_CONFIG[s] : null;
          return (
            <button
              key={s}
              onClick={() => setStatusFilter(s)}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium whitespace-nowrap transition-all ${
                active
                  ? 'text-white shadow-sm'
                  : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-slate-800 hover:border-slate-300'
              }`}
              style={active ? { backgroundColor: tenant?.primaryColor } : {}}
            >
              {s === 'all' ? 'All Orders' : STATUS_CONFIG[s].label}
              <span className={`inline-flex items-center justify-center w-5 h-5 rounded-full text-xs font-bold ${
                active ? 'bg-white/20 text-white' : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400'
              }`}>
                {s === 'all' ? orders.length : (counts[s] ?? 0)}
              </span>
            </button>
          );
        })}
      </div>

      {/* Search */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
        <input
          type="text"
          placeholder="Search orders..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full pl-9 pr-4 py-2.5 border border-slate-300 dark:border-slate-700 rounded-lg bg-white dark:bg-slate-900 text-slate-800 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-primary-400 text-sm"
        />
      </div>

      {/* Orders list */}
      <div className="space-y-3">
        {filtered.length === 0 ? (
          <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-12 text-center">
            <Package className="w-12 h-12 text-slate-300 dark:text-slate-600 mx-auto mb-3" />
            <p className="text-slate-500 dark:text-slate-400 font-medium">No orders found</p>
          </div>
        ) : (
          filtered.map((order) => {
            const isExpanded = expandedId === order.id;
            const nextStatuses = STATUS_FLOW[order.status];
            return (
              <div
                key={order.id}
                className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden"
              >
                {/* Order header */}
                <div
                  className="flex items-start sm:items-center justify-between p-4 cursor-pointer hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors"
                  onClick={() => setExpandedId(isExpanded ? null : order.id)}
                >
                  <div className="flex items-start sm:items-center gap-3 flex-1 min-w-0">
                    <div className="w-9 h-9 rounded-lg bg-slate-100 dark:bg-slate-800 flex items-center justify-center flex-shrink-0">
                      <Package className="w-4 h-4 text-slate-500 dark:text-slate-400" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="text-xs font-mono text-slate-400 dark:text-slate-500">{order.id}</span>
                        <StatusBadge status={order.status} />
                      </div>
                      <p className="font-medium text-slate-900 dark:text-white mt-0.5 truncate">{order.product}</p>
                      <p className="text-xs text-slate-500 dark:text-slate-400">{order.customerName} · {order.createdAt}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 ml-3 flex-shrink-0">
                    <span className="font-bold text-slate-900 dark:text-white">${order.amount.toLocaleString()}</span>
                    <ChevronDown className={`w-4 h-4 text-slate-400 transition-transform ${isExpanded ? 'rotate-180' : ''}`} />
                  </div>
                </div>

                {/* Expanded details */}
                {isExpanded && (
                  <div className="px-4 pb-4 border-t border-slate-100 dark:border-slate-800">
                    <div className="pt-4">
                      <p className="text-xs font-medium text-slate-500 dark:text-slate-400 mb-2 uppercase tracking-wide">Order Progress</p>
                      <OrderTimeline status={order.status} />
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-4">
                      {(
                        [
                          { label: 'Order ID', value: order.id },
                          { label: 'Customer', value: order.customerName },
                          { label: 'Created', value: order.createdAt },
                          { label: 'Updated', value: order.updatedAt },
                        ] as const
                      ).map(({ label, value }) => (
                        <div key={label} className="bg-slate-50 dark:bg-slate-800 rounded-lg p-3">
                          <p className="text-xs text-slate-500 dark:text-slate-400">{label}</p>
                          <p className="text-sm font-medium text-slate-900 dark:text-white mt-0.5 truncate">{value}</p>
                        </div>
                      ))}
                    </div>

                    {canEdit && nextStatuses.length > 0 && (
                      <div className="mt-4 flex flex-wrap gap-2">
                        <span className="text-xs font-medium text-slate-500 dark:text-slate-400 self-center">Update status:</span>
                        {nextStatuses.map((s) => {
                          const cfg = STATUS_CONFIG[s];
                          const Icon = cfg.icon;
                          return (
                            <button
                              key={s}
                              onClick={() => handleStatusUpdate(order.id, s)}
                              disabled={updatingId === order.id}
                              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors disabled:opacity-50 ${cfg.bg} ${cfg.text} border-current/20`}
                            >
                              {updatingId === order.id ? (
                                <RefreshCw className="w-3 h-3 animate-spin" />
                              ) : (
                                <Icon className="w-3 h-3" />
                              )}
                              Mark as {cfg.label}
                            </button>
                          );
                        })}
                      </div>
                    )}
                  </div>
                )}
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}

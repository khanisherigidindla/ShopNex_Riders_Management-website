import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { mockStore } from '../../lib/mockStore';
import {
  Users,
  MapPin,
  UserCheck,
  Inbox,
  TrendingUp,
  UserX,
  PlusCircle,
  Send,
  Download,
  AlertCircle,
  CheckCircle2,
  Clock,
  Sparkles,
} from 'lucide-react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
} from 'recharts';

export const Dashboard: React.FC = () => {
  const [stats, setStats] = useState<any | null>(null);

  useEffect(() => {
    const ridersData = mockStore.getRiders();
    const locs = mockStore.getLocations();
    const assocs = mockStore.getAssociates();
    const inbox = mockStore.getInbox();
    const logs = mockStore.getAuditLogs();

    const activeCount = ridersData.riders.filter((r) => r.is_active).length;
    const disabledCount = ridersData.riders.filter((r) => !r.is_active).length;
    const openAreasCount = locs.filter((l) => l.status === 'open').length;
    const pendingAssocsCount = assocs.filter((a) => a.status === 'pending').length;
    const openTicketsCount = inbox.tickets.filter((t) => t.status !== 'Resolved').length;

    // Status breakdown
    const statusCounts: Record<string, number> = {};
    ridersData.riders.forEach((r) => {
      const s = r.application?.status || 'New Application';
      statusCounts[s] = (statusCounts[s] || 0) + 1;
    });

    const statusChartData = Object.entries(statusCounts).map(([status, count]) => ({
      status: status.replace('Application', '').trim(),
      count,
    }));

    // Source breakdown
    const sourceCounts: Record<string, number> = {};
    ridersData.riders.forEach((r) => {
      const s = r.application?.source || 'website';
      sourceCounts[s] = (sourceCounts[s] || 0) + 1;
    });

    const sourceChartData = Object.entries(sourceCounts).map(([source, value]) => ({
      name: source.replace('_', ' ').toUpperCase(),
      value,
    }));

    // Timeseries mock
    const timeseriesData = [
      { day: 'Mon', applications: 4 },
      { day: 'Tue', applications: 7 },
      { day: 'Wed', applications: 9 },
      { day: 'Thu', applications: 6 },
      { day: 'Fri', applications: 12 },
      { day: 'Sat', applications: 15 },
      { day: 'Sun', applications: 11 },
    ];

    setStats({
      totalRiders: ridersData.total,
      activeRiders: activeCount,
      disabledRiders: disabledCount,
      openAreas: openAreasCount,
      pendingAssociates: pendingAssocsCount,
      openTickets: openTicketsCount,
      statusChartData,
      sourceChartData,
      timeseriesData,
      recentLogs: logs.slice(0, 6),
    });
  }, []);

  if (!stats) {
    return <div className="p-8 text-center text-sm font-semibold text-ink-muted">Loading metrics...</div>;
  }

  const PIE_COLORS = ['#5B3DF5', '#FF8A00', '#16A34A', '#0EA5E9', '#EC4899', '#8B5CF6'];

  return (
    <div className="space-y-8">
      {/* Top Header & Quick Actions */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-heading font-extrabold text-2xl sm:text-3xl text-ink">
            Recruitment Command Centre
          </h1>
          <p className="text-xs sm:text-sm text-ink-muted">
            Real-time overview of rider intake, local area capacities, and network referrals.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Link
            to="/sa/riders"
            className="px-4 py-2 rounded-pill bg-brand hover:bg-brand-hover text-white text-xs font-bold shadow-soft flex items-center gap-1.5 transition-colors"
          >
            <PlusCircle className="w-3.5 h-3.5" />
            <span>Add Rider</span>
          </Link>

          <Link
            to="/sa/messaging"
            className="px-4 py-2 rounded-pill bg-accent hover:bg-accent-hover text-white text-xs font-bold shadow-soft flex items-center gap-1.5 transition-colors"
          >
            <Send className="w-3.5 h-3.5" />
            <span>Send Broadcast</span>
          </Link>
        </div>
      </div>

      {/* KPI Cards Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
        <div className="p-5 rounded-card bg-surface shadow-card border border-black/8 space-y-1">
          <span className="text-[11px] uppercase font-bold text-ink-muted tracking-wider block">
            Total Riders
          </span>
          <span className="font-heading font-extrabold text-3xl text-ink">
            {stats.totalRiders}
          </span>
          <span className="text-[10px] text-emerald-600 font-bold block">+8 this week</span>
        </div>

        <div className="p-5 rounded-card bg-surface shadow-card border border-black/8 space-y-1">
          <span className="text-[11px] uppercase font-bold text-ink-muted tracking-wider block">
            Active Riders
          </span>
          <span className="font-heading font-extrabold text-3xl text-emerald-600">
            {stats.activeRiders}
          </span>
          <span className="text-[10px] text-ink-muted block">Ready for orders</span>
        </div>

        <div className="p-5 rounded-card bg-surface shadow-card border border-black/8 space-y-1">
          <span className="text-[11px] uppercase font-bold text-ink-muted tracking-wider block">
            Disabled / Hold
          </span>
          <span className="font-heading font-extrabold text-3xl text-rose-600">
            {stats.disabledRiders}
          </span>
          <span className="text-[10px] text-rose-500 block">Blocked login</span>
        </div>

        <div className="p-5 rounded-card bg-surface shadow-card border border-black/8 space-y-1">
          <span className="text-[11px] uppercase font-bold text-ink-muted tracking-wider block">
            Open Areas
          </span>
          <span className="font-heading font-extrabold text-3xl text-brand">
            {stats.openAreas}
          </span>
          <span className="text-[10px] text-ink-muted block">In Hyderabad</span>
        </div>

        <div className="p-5 rounded-card bg-surface shadow-card border border-black/8 space-y-1">
          <span className="text-[11px] uppercase font-bold text-ink-muted tracking-wider block">
            Pending Associates
          </span>
          <span className="font-heading font-extrabold text-3xl text-accent">
            {stats.pendingAssociates}
          </span>
          <span className="text-[10px] text-amber-600 font-bold block">Action needed</span>
        </div>

        <div className="p-5 rounded-card bg-surface shadow-card border border-black/8 space-y-1">
          <span className="text-[11px] uppercase font-bold text-ink-muted tracking-wider block">
            Open Tickets
          </span>
          <span className="font-heading font-extrabold text-3xl text-indigo-600">
            {stats.openTickets}
          </span>
          <span className="text-[10px] text-ink-muted block">Support queue</span>
        </div>
      </div>

      {/* Visual Analytics Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Weekly Intake Area Chart */}
        <div className="lg:col-span-8 p-6 rounded-card bg-surface shadow-card border border-black/8 space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-heading font-extrabold text-base text-ink">
                Intake Volume (Past 7 Days)
              </h3>
              <p className="text-xs text-ink-muted">Daily rider application submissions</p>
            </div>
            <span className="text-xs font-bold text-brand bg-brand-soft px-2.5 py-1 rounded-full">
              Trend +24%
            </span>
          </div>

          <div className="h-64 w-full pt-2">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={stats.timeseriesData}>
                <defs>
                  <linearGradient id="brandGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#5B3DF5" stopOpacity={0.4} />
                    <stop offset="95%" stopColor="#5B3DF5" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <XAxis dataKey="day" stroke="#A9A6BC" fontSize={11} tickLine={false} />
                <YAxis stroke="#A9A6BC" fontSize={11} tickLine={false} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#14121F',
                    borderRadius: '12px',
                    color: '#fff',
                    fontSize: '12px',
                  }}
                />
                <Area
                  type="monotone"
                  dataKey="applications"
                  stroke="#5B3DF5"
                  strokeWidth={3}
                  fillOpacity={1}
                  fill="url(#brandGrad)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Recruitment Channels Pie Chart */}
        <div className="lg:col-span-4 p-6 rounded-card bg-surface shadow-card border border-black/8 space-y-4">
          <div>
            <h3 className="font-heading font-extrabold text-base text-ink">
              Recruitment Sources
            </h3>
            <p className="text-xs text-ink-muted">Where candidate applicants originate</p>
          </div>

          <div className="h-52 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={stats.sourceChartData}
                  cx="50%"
                  cy="50%"
                  innerRadius={50}
                  outerRadius={75}
                  paddingAngle={4}
                  dataKey="value"
                >
                  {stats.sourceChartData.map((_: any, index: number) => (
                    <Cell key={`cell-${index}`} fill={PIE_COLORS[index % PIE_COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>

          <div className="flex flex-wrap gap-2 text-[10px] font-semibold text-ink-muted justify-center">
            {stats.sourceChartData.map((item: any, i: number) => (
              <span key={item.name} className="flex items-center gap-1">
                <span
                  className="w-2 h-2 rounded-full"
                  style={{ backgroundColor: PIE_COLORS[i % PIE_COLORS.length] }}
                />
                <span>{item.name}: {item.value}</span>
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Two Lower Columns: Application Funnel BarChart & Recent Activity Log */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Status Funnel */}
        <div className="lg:col-span-7 p-6 rounded-card bg-surface shadow-card border border-black/8 space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-heading font-extrabold text-base text-ink">
                Candidate Funnel by Status
              </h3>
              <p className="text-xs text-ink-muted">Distribution across recruitment stages</p>
            </div>
            <Link to="/sa/riders" className="text-xs font-bold text-brand hover:underline">
              Manage Funnel →
            </Link>
          </div>

          <div className="h-60 w-full pt-2">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={stats.statusChartData}>
                <XAxis dataKey="status" stroke="#A9A6BC" fontSize={10} tickLine={false} />
                <YAxis stroke="#A9A6BC" fontSize={11} tickLine={false} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#14121F',
                    borderRadius: '12px',
                    color: '#fff',
                    fontSize: '12px',
                  }}
                />
                <Bar dataKey="count" fill="#FF8A00" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Live Audit Log Stream */}
        <div className="lg:col-span-5 p-6 rounded-card bg-surface shadow-card border border-black/8 space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-heading font-extrabold text-base text-ink">
                Recent Audit Trail
              </h3>
              <p className="text-xs text-ink-muted">System actions and operator logs</p>
            </div>
            <Link to="/sa/audit" className="text-xs font-bold text-brand hover:underline">
              Full Log →
            </Link>
          </div>

          <div className="space-y-2.5">
            {stats.recentLogs.map((log: any) => (
              <div
                key={log.id}
                className="p-3 rounded-xl bg-canvas border border-black/5 text-xs flex items-center justify-between gap-3"
              >
                <div className="space-y-0.5 overflow-hidden">
                  <span className="font-mono font-bold text-brand text-[11px] block truncate">
                    {log.action}
                  </span>
                  <span className="text-ink-muted text-[10px]">
                    Entity: {log.entity} {log.entity_id ? `(${log.entity_id})` : ''}
                  </span>
                </div>
                <span className="text-[10px] text-ink-muted shrink-0">
                  {new Date(log.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

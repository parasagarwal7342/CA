import React from 'react';
import { PortalLayout } from "@/components/layout/PortalLayout";
import { StatCard } from "@/components/ui/StatCard";
import { mockDashboardSummary, mockRecentActivity } from "@/lib/mockData";
import { useGetDashboardSummary, useGetRecentActivity } from "@workspace/api-client-react";
import { IndianRupee, FileText, AlertTriangle, Activity } from "lucide-react";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

export default function ConsumerDashboard() {
  const { data: summary, isLoading: isLoadingSummary } = useGetDashboardSummary();
  const { data: activity, isLoading: isLoadingActivity } = useGetRecentActivity();

  const data = summary || mockDashboardSummary;
  const recentActivity = activity || mockRecentActivity;

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
    }).format(value);
  };

  return (
    <PortalLayout>
      <div className="space-y-6 pb-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-1"
          >
            <h1 className="text-3xl font-bold text-slate-900 tracking-tight">Financial Intelligence</h1>
            <p className="text-slate-500 font-medium">Your sovereign wealth and compliance overview</p>
          </motion.div>
          
          <div className="px-4 py-2 bg-emerald-50 border border-emerald-100 rounded-lg text-emerald-700 text-sm font-semibold shadow-sm">
            Live Compliance Status: Optimal
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <StatCard
            title="Total Income (YTD)"
            value={formatCurrency(data.totalIncome)}
            icon={<IndianRupee className="h-5 w-5" />}
            trend={{ value: 12.5, isPositive: true }}
          />
          <StatCard
            title="Total Expenses"
            value={formatCurrency(data.totalExpenses)}
            icon={<Activity className="h-5 w-5" />}
            trend={{ value: 4.2, isPositive: false }}
          />
          <StatCard
            title="Compliance Score"
            value={`${data.complianceScore}/100`}
            icon={<AlertTriangle className="h-5 w-5" />}
            description="Next review: Apr 15"
          />
          <StatCard
            title="Processed Documents"
            value={data.documentCount}
            icon={<FileText className="h-5 w-5" />}
            description={`${data.pendingDocuments} pending review`}
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <motion.div 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="lg:col-span-2 bg-white border border-slate-200/60 rounded-xl p-6 shadow-sm relative overflow-hidden"
          >
            <div className="flex items-center justify-between mb-8">
              <h3 className="text-lg font-bold text-slate-900 tracking-tight">Cash Flow Analysis</h3>
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 rounded-full bg-primary" />
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Income</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 rounded-full bg-destructive" />
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Expenses</span>
                </div>
              </div>
            </div>
            
            <div className="h-[320px] -ml-4">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={data.monthlyIncome?.map((inc, i) => ({
                  name: inc.month,
                  income: inc.amount,
                  expenses: data.monthlyExpenses?.[i]?.amount || 0
                })) || []}>
                  <defs>
                    <linearGradient id="colorIncome" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.15}/>
                      <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0}/>
                    </linearGradient>
                    <linearGradient id="colorExpenses" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="hsl(var(--destructive))" stopOpacity={0.15}/>
                      <stop offset="95%" stopColor="hsl(var(--destructive))" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#F1F5F9" />
                  <XAxis 
                    dataKey="name" 
                    axisLine={false} 
                    tickLine={false} 
                    tick={{fill: '#94A3B8', fontSize: 11, fontWeight: 500}} 
                  />
                  <YAxis 
                    axisLine={false} 
                    tickLine={false} 
                    tick={{fill: '#94A3B8', fontSize: 10, fontWeight: 500}} 
                    tickFormatter={(value) => `₹${value/100000}L`}
                  />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: '#fff', 
                      border: '1px solid #E2E8F0', 
                      borderRadius: '8px', 
                      boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)',
                      padding: '8px 12px'
                    }}
                    itemStyle={{ fontWeight: 600, fontSize: '12px' }}
                    labelStyle={{ color: '#94A3B8', fontWeight: 500, fontSize: '10px', textTransform: 'uppercase', marginBottom: '2px' }}
                  />
                  <Area type="monotone" dataKey="income" stroke="hsl(var(--primary))" fillOpacity={1} fill="url(#colorIncome)" strokeWidth={2.5} />
                  <Area type="monotone" dataKey="expenses" stroke="hsl(var(--destructive))" fillOpacity={1} fill="url(#colorExpenses)" strokeWidth={2.5} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-white border border-slate-200/60 rounded-xl p-6 shadow-sm"
          >
            <div className="flex items-center justify-between mb-8">
              <h3 className="text-lg font-bold text-slate-900 tracking-tight">Recent Intelligence</h3>
              <Activity className="h-4 w-4 text-slate-300" />
            </div>
            
            <div className="space-y-6">
              {recentActivity.map((activity, idx) => (
                <div key={activity.id} className="flex items-start gap-4">
                  <div className="w-1.5 h-1.5 mt-2 rounded-full bg-primary shrink-0" />
                  <div>
                    <p className="text-sm font-bold text-slate-900 leading-tight mb-1">{activity.action}</p>
                    <p className="text-xs text-slate-500 font-medium leading-relaxed">{activity.description}</p>
                    <div className="flex items-center gap-2 mt-2">
                      <span className="text-[9px] font-bold text-primary/70 uppercase tracking-wider px-1.5 py-0.5 rounded bg-primary/5">
                        {activity.type || 'system'}
                      </span>
                      <span className="text-[9px] text-slate-400 font-medium uppercase">{activity.timestamp}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </PortalLayout>
  );
}

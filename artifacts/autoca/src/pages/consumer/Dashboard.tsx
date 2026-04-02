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
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Financial Intelligence</h1>
          <p className="text-muted-foreground mt-1">Your sovereign wealth and compliance overview</p>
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
            description="Status: Optimal"
          />
          <StatCard
            title="Processed Documents"
            value={data.documentCount}
            icon={<FileText className="h-5 w-5" />}
            description={`${data.pendingDocuments} pending review`}
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 bg-card border border-card-border rounded-xl p-6 shadow-sm">
            <h3 className="text-lg font-semibold mb-6 text-card-foreground">Cash Flow Analysis</h3>
            <div className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={data.monthlyIncome?.map((inc, i) => ({
                  name: inc.month,
                  income: inc.amount,
                  expenses: data.monthlyExpenses?.[i]?.amount || 0
                })) || []}>
                  <defs>
                    <linearGradient id="colorIncome" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0}/>
                    </linearGradient>
                    <linearGradient id="colorExpenses" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="hsl(var(--destructive))" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="hsl(var(--destructive))" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="hsl(var(--border))" />
                  <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: 'hsl(var(--muted-foreground))'}} />
                  <YAxis axisLine={false} tickLine={false} tick={{fill: 'hsl(var(--muted-foreground))'}} tickFormatter={(value) => `₹${value/100000}L`} />
                  <Tooltip 
                    contentStyle={{ backgroundColor: 'hsl(var(--card))', borderColor: 'hsl(var(--border))', borderRadius: '8px' }}
                    itemStyle={{ color: 'hsl(var(--card-foreground))' }}
                  />
                  <Area type="monotone" dataKey="income" stroke="hsl(var(--primary))" fillOpacity={1} fill="url(#colorIncome)" strokeWidth={2} />
                  <Area type="monotone" dataKey="expenses" stroke="hsl(var(--destructive))" fillOpacity={1} fill="url(#colorExpenses)" strokeWidth={2} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="bg-card border border-card-border rounded-xl p-6 shadow-sm">
            <h3 className="text-lg font-semibold mb-6 text-card-foreground">Recent Intelligence</h3>
            <div className="space-y-4">
              {recentActivity.map((activity) => (
                <div key={activity.id} className="flex items-start gap-4">
                  <div className="w-2 h-2 mt-2 rounded-full bg-primary shrink-0" />
                  <div>
                    <p className="text-sm font-medium text-card-foreground">{activity.action}</p>
                    <p className="text-xs text-muted-foreground mt-0.5">{activity.description}</p>
                    <p className="text-[10px] text-muted-foreground/60 mt-1">{activity.timestamp}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </PortalLayout>
  );
}

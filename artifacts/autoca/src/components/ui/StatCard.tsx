import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";

interface StatCardProps {
  title: string;
  value: string | number;
  icon: React.ReactNode;
  description?: string;
  trend?: {
    value: number;
    isPositive: boolean;
  };
  className?: string;
}

export function StatCard({ title, value, icon, description, trend, className }: StatCardProps) {
  return (
    <Card className={cn("overflow-hidden border-slate-200/60 shadow-sm hover:shadow-md transition-all duration-300 bg-white rounded-xl", className)}>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-1.5 px-5 pt-5 bg-transparent">
        <CardTitle className="text-xs font-bold text-slate-400 uppercase tracking-wider">{title}</CardTitle>
        <div className="h-9 w-9 rounded-xl bg-primary/5 flex items-center justify-center text-primary border border-primary/10 transition-colors">
          {icon}
        </div>
      </CardHeader>
      <CardContent className="px-5 pb-5 bg-transparent">
        <div className="text-2xl font-bold tracking-tight text-slate-900">{value}</div>
        {(description || trend) && (
          <div className="flex items-center gap-2 mt-1.5">
            {trend && (
              <span className={cn(
                "px-1.5 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider",
                trend.isPositive ? "text-emerald-600 bg-emerald-50" : "text-rose-600 bg-rose-50"
              )}>
                {trend.isPositive ? "↑" : "↓"} {trend.value}%
              </span>
            )}
            {description && <span className="text-xs font-medium text-slate-400">{description}</span>}
          </div>
        )}
      </CardContent>
    </Card>
  );
}

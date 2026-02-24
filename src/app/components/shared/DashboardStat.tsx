import React from "react";
import StatCard from "@/app/components/shared/StatCard";

interface DashboardStatProps {
  label: string;
  val: string;
  trend: string;
  icon: React.ReactNode;
  color?: string;
  delay?: number;
}

const DashboardStat = ({
  label,
  val,
  trend,
  icon,
  color = "text-[#2D5A27]",
  delay = 0,
}: DashboardStatProps) => (
  <StatCard
    icon={<div className={color}>{icon}</div>}
    label={label}
    value={val}
    change={trend}
    trend={trend.startsWith("+") ? "up" : "down"}
    delay={delay}
  />
);

export default DashboardStat;

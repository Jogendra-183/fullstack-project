import Badge from "@/app/components/shared/Badge";
import DashboardStat from "@/app/components/shared/DashboardStat";
import LiveIndicator from "@/app/components/shared/LiveIndicator";
import {
  AreaChart,
  Area,
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";
import { DollarSign, ShoppingCart, Package } from "lucide-react";
import { CHART_DATA, CATEGORY_DATA } from "@/data/chartData";

interface FarmerDashboardOverviewProps {
  triggerSuccess: (title: string, message: string) => void;
}

const FarmerDashboardOverview = ({
  triggerSuccess: _triggerSuccess,
}: FarmerDashboardOverviewProps) => (
  <div className="space-y-16">
    <header className="flex justify-between items-end">
      <div>
        <Badge variant="premium" pulse>
          Pro Account
        </Badge>
        <h1 className="text-6xl font-serif font-bold bg-gradient-to-br from-stone-900 via-stone-800 to-stone-700 dark:from-white dark:via-stone-100 dark:to-stone-300 bg-clip-text text-transparent mt-4 tracking-tight">
          Business Intelligence
        </h1>
      </div>
      <LiveIndicator />
    </header>

    <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
      <DashboardStat
        label="Net Revenue"
        val="₹1.24L"
        trend="+12.4%"
        icon={<DollarSign size={24} />}
        delay={0}
      />
      <DashboardStat
        label="Total Orders"
        val="367"
        trend="+28%"
        icon={<ShoppingCart size={24} />}
        color="text-blue-600"
        delay={0.1}
      />
      <DashboardStat
        label="Stock Health"
        val="94%"
        trend="Optimal"
        icon={<Package size={24} />}
        color="text-indigo-600"
        delay={0.2}
      />
    </div>

    <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
      <div className="bg-gradient-to-br from-white to-stone-50/30 dark:from-stone-900 dark:to-stone-950/30 p-12 rounded-[4rem] border border-stone-200/50 dark:border-stone-800/50 shadow-xl backdrop-blur-sm">
        <div className="flex items-center justify-between mb-10">
          <h3 className="text-3xl font-serif font-bold bg-gradient-to-br from-stone-900 to-stone-700 dark:from-white dark:to-stone-300 bg-clip-text text-transparent">
            Revenue Trend
          </h3>
          <Badge variant="success">+28% Growth</Badge>
        </div>
        <ResponsiveContainer width="100%" height={300}>
          <AreaChart data={CHART_DATA}>
            <defs>
              <linearGradient
                id="colorRevenue"
                x1="0"
                y1="0"
                x2="0"
                y2="1"
              >
                <stop
                  offset="5%"
                  stopColor="#2D5A27"
                  stopOpacity={0.3}
                />
                <stop
                  offset="95%"
                  stopColor="#2D5A27"
                  stopOpacity={0}
                />
              </linearGradient>
            </defs>
            <CartesianGrid
              strokeDasharray="3 3"
              stroke="#e5e7eb"
              opacity={0.3}
            />
            <XAxis
              dataKey="month"
              stroke="#9ca3af"
              style={{
                fontSize: "12px",
                fontWeight: "bold",
              }}
            />
            <YAxis
              stroke="#9ca3af"
              style={{
                fontSize: "12px",
                fontWeight: "bold",
              }}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: "white",
                border: "1px solid #e5e7eb",
                borderRadius: "1rem",
                boxShadow:
                  "0 10px 30px rgba(0,0,0,0.1)",
              }}
            />
            <Area
              type="monotone"
              dataKey="revenue"
              stroke="#2D5A27"
              strokeWidth={3}
              fillOpacity={1}
              fill="url(#colorRevenue)"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      <div className="bg-gradient-to-br from-white to-stone-50/30 dark:from-stone-900 dark:to-stone-950/30 p-12 rounded-[4rem] border border-stone-200/50 dark:border-stone-800/50 shadow-xl backdrop-blur-sm">
        <div className="flex items-center justify-between mb-10">
          <h3 className="text-3xl font-serif font-bold bg-gradient-to-br from-stone-900 to-stone-700 dark:from-white dark:to-stone-300 bg-clip-text text-transparent">
            Category Split
          </h3>
          <Badge variant="info">4 Categories</Badge>
        </div>
        <ResponsiveContainer width="100%" height={300}>
          <PieChart>
            <Pie
              data={CATEGORY_DATA}
              cx="50%"
              cy="50%"
              innerRadius={60}
              outerRadius={100}
              paddingAngle={5}
              dataKey="value"
            >
              {CATEGORY_DATA.map((entry, index) => (
                <Cell
                  key={`cell-${index}`}
                  fill={entry.color}
                />
              ))}
            </Pie>
            <Tooltip
              contentStyle={{
                backgroundColor: "white",
                border: "1px solid #e5e7eb",
                borderRadius: "1rem",
                boxShadow:
                  "0 10px 30px rgba(0,0,0,0.1)",
              }}
            />
          </PieChart>
        </ResponsiveContainer>
        <div className="grid grid-cols-2 gap-4 mt-6">
          {CATEGORY_DATA.map((cat, i) => (
            <div
              key={i}
              className="flex items-center gap-2"
            >
              <div
                className="w-3 h-3 rounded-full"
                style={{ backgroundColor: cat.color }}
              />
              <span className="text-sm text-stone-600 dark:text-stone-400">
                {cat.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  </div>
);

export default FarmerDashboardOverview;

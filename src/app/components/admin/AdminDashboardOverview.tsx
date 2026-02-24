import { DollarSign, Users, Package, Store } from "lucide-react";
import Badge from "@/app/components/shared/Badge";
import DashboardStat from "@/app/components/shared/DashboardStat";

const AdminDashboardOverview = () => (
  <div className="space-y-16">
    <header>
      <Badge variant="premium" pulse>
        Admin Control
      </Badge>
      <h1 className="text-6xl font-serif font-bold bg-gradient-to-br from-stone-900 to-stone-700 dark:from-white dark:to-stone-300 bg-clip-text text-transparent mt-4 tracking-tight">
        Platform Analytics
      </h1>
    </header>
    <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
      <DashboardStat
        label="Total GMV"
        val="₹84.2Cr"
        trend="+15.2%"
        icon={<DollarSign size={24} />}
        color="text-violet-600"
        delay={0}
      />
      <DashboardStat
        label="Active Users"
        val="2,547"
        trend="+8.3%"
        icon={<Users size={24} />}
        color="text-blue-600"
        delay={0.1}
      />
      <DashboardStat
        label="Collectives"
        val="156"
        trend="+12%"
        icon={<Store size={24} />}
        color="text-emerald-600"
        delay={0.2}
      />
      <DashboardStat
        label="Products"
        val="1,234"
        trend="+22%"
        icon={<Package size={24} />}
        color="text-amber-600"
        delay={0.3}
      />
    </div>
  </div>
);

export default AdminDashboardOverview;

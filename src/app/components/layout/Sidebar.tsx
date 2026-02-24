import { motion } from "motion/react";
import {
  Leaf,
  LayoutDashboard,
  Activity,
  Plus,
  Package,
  MessageSquare,
  ShoppingCart,
  Heart,
  Truck,
  Users,
  LogOut,
} from "lucide-react";
import type { ViewType, SubViewType, UserRole } from "@/types";

interface SidebarProps {
  role: UserRole;
  setView: (view: ViewType) => void;
  subView: SubViewType;
  setSubView: (view: SubViewType) => void;
  onLogout: () => void;
}

const Sidebar = ({
  role,
  setView,
  subView,
  setSubView,
  onLogout,
}: SidebarProps) => {
  const items: Record<UserRole, { id: SubViewType; icon: React.ReactNode; label: string; badge?: number }[]> = {
    Admin: [
      {
        id: "overview",
        icon: <LayoutDashboard size={20} />,
        label: "Analytics",
      },
      {
        id: "sellers",
        icon: <Users size={20} />,
        label: "Collectives",
      },
    ],
    Farmer: [
      {
        id: "overview",
        icon: <Activity size={20} />,
        label: "Dashboard",
      },
      {
        id: "add",
        icon: <Plus size={20} />,
        label: "New Product",
      },
      {
        id: "inventory",
        icon: <Package size={20} />,
        label: "Inventory",
      },
      {
        id: "messages",
        icon: <MessageSquare size={20} />,
        label: "Messages",
        badge: 3,
      },
    ],
    Buyer: [
      {
        id: "overview",
        icon: <ShoppingCart size={20} />,
        label: "Marketplace",
      },
      {
        id: "wishlist",
        icon: <Heart size={20} />,
        label: "Wishlist",
      },
      {
        id: "shipments",
        icon: <Truck size={20} />,
        label: "Tracking",
      },
    ],
  };

  return (
    <aside className="w-80 bg-gradient-to-br from-white to-stone-50/30 dark:from-stone-900 dark:to-stone-950/30 border-r border-stone-200/50 dark:border-stone-800/50 h-screen sticky top-0 flex flex-col p-8 z-20 backdrop-blur-xl shadow-xl">
      <motion.div
        whileHover={{ scale: 1.02 }}
        className="mb-16 cursor-pointer group"
        onClick={() => setView("landing")}
      >
        <div className="flex items-center gap-4">
          <motion.div
            whileHover={{ rotate: 360 }}
            transition={{ duration: 0.6 }}
            className="p-3 bg-gradient-to-br from-[#2D5A27] via-emerald-600 to-[#1e3d19] text-white rounded-2xl group-hover:scale-110 transition-transform shadow-xl relative overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-tr from-white/20 to-transparent" />
            <Leaf size={26} className="relative z-10" />
          </motion.div>
          <h2 className="text-2xl font-serif font-bold bg-gradient-to-r from-[#2D5A27] to-emerald-600 bg-clip-text text-transparent">
            Earth&Harvest
          </h2>
        </div>
        <p className="text-[9px] font-black uppercase text-stone-400 tracking-[0.3em] mt-5 ml-1">
          {role} Portal
        </p>
      </motion.div>

      <nav className="flex-1 space-y-3">
        {(items[role] || []).map((item) => (
          <motion.button
            key={item.id}
            onClick={() => setSubView(item.id)}
            whileHover={{ scale: 1.02, x: 4 }}
            whileTap={{ scale: 0.98 }}
            className={`w-full flex items-center gap-4 px-6 py-4 rounded-2xl transition-all duration-300 relative ${
              subView === item.id
                ? "bg-gradient-to-r from-[#2D5A27] via-emerald-600 to-emerald-700 text-white shadow-xl shadow-[#2d5a27]/30"
                : "text-stone-500 hover:bg-stone-100/80 dark:hover:bg-stone-800/80 hover:text-stone-900 dark:hover:text-white"
            }`}
          >
            {item.icon}
            <span className="text-sm font-bold flex-1 text-left">
              {item.label}
            </span>
            {item.badge && (
              <div className="px-2 py-0.5 bg-red-500 text-white text-[10px] font-black rounded-full">
                {item.badge}
              </div>
            )}
          </motion.button>
        ))}
      </nav>

      <motion.button
        onClick={onLogout}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        className="mt-auto flex items-center gap-4 p-5 rounded-2xl text-red-500 hover:bg-red-50 dark:hover:bg-red-950/20 font-bold transition-all group"
      >
        <LogOut
          size={20}
          className="group-hover:-translate-x-1 transition-transform"
        />
        <span>Logout</span>
      </motion.button>
    </aside>
  );
};

export default Sidebar;

import { useState, useEffect } from "react";
import {
  Leaf,
  Search,
  Sun,
  Moon,
  ChevronRight,
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { toast, Toaster } from "sonner";

// Layout
import Sidebar from "@/app/components/layout/Sidebar";

// Modals & Overlays
import SuccessModal from "@/app/components/modals/SuccessModal";
import SearchOverlay from "@/app/components/shared/SearchOverlay";

// Auth
import AuthPage from "@/app/components/auth/AuthPage";

// Landing
import LandingPage from "@/app/components/landing/LandingPage";

// Farmer
import FarmerDashboardOverview from "@/app/components/farmer/FarmerDashboardOverview";
import FarmerAddProduct from "@/app/components/farmer/FarmerAddProduct";
import FarmerInventory from "@/app/components/farmer/FarmerInventory";
import FarmerMessages from "@/app/components/farmer/FarmerMessages";

// Buyer
import BuyerOverview from "@/app/components/buyer/BuyerOverview";
import BuyerWishlist from "@/app/components/buyer/BuyerWishlist";
import BuyerShipments from "@/app/components/buyer/BuyerShipments";

// Admin
import AdminDashboardOverview from "@/app/components/admin/AdminDashboardOverview";
import AdminSellers from "@/app/components/admin/AdminSellers";

// Data
import { PRODUCTS } from "@/data/products";

// Types
import type { ViewType, SubViewType, UserRole, SuccessState } from "@/types";

export default function App() {
  const [view, setView] = useState<ViewType>("landing");
  const [subView, setSubView] = useState<SubViewType>("overview");
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [success, setSuccess] = useState<SuccessState>({
    isOpen: false,
    title: "",
    message: "",
  });

  useEffect(() => {
    document.documentElement.classList.toggle("dark", isDarkMode);
  }, [isDarkMode]);

  useEffect(() => setSubView("overview"), [view]);

  const triggerSuccess = (title: string, message: string) =>
    setSuccess({ isOpen: true, title, message });

  const handleLogout = () => {
    setView("landing");
    toast.success("Logged out successfully");
    triggerSuccess("Session Ended", "You've been safely logged out.");
  };

  const handleAuthSuccess = (role: UserRole) => {
    setView(
      role === "Farmer"
        ? "farmer-dash"
        : role === "Buyer"
          ? "buyer-dash"
          : "admin-dash",
    );
    triggerSuccess("Welcome!", `Access granted to your ${role} dashboard.`);
  };

  const isDashboard = view.includes("-dash");

  const renderSubPage = () => {
    const role = view.split("-")[0];
    if (role === "farmer") {
      switch (subView) {
        case "overview":
          return <FarmerDashboardOverview triggerSuccess={triggerSuccess} />;
        case "add":
          return <FarmerAddProduct onAction={triggerSuccess} />;
        case "inventory":
          return <FarmerInventory products={PRODUCTS} />;
        case "messages":
          return <FarmerMessages onAction={triggerSuccess} />;
        default:
          return null;
      }
    }
    if (role === "buyer") {
      switch (subView) {
        case "overview":
          return <BuyerOverview triggerSuccess={triggerSuccess} />;
        case "wishlist":
          return <BuyerWishlist />;
        case "shipments":
          return <BuyerShipments />;
        default:
          return null;
      }
    }
    if (role === "admin") {
      switch (subView) {
        case "overview":
          return <AdminDashboardOverview />;
        case "sellers":
          return <AdminSellers />;
        default:
          return null;
      }
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#FAF9F6] via-stone-50 to-stone-100/50 dark:from-stone-950 dark:via-stone-950 dark:to-stone-900 font-sans transition-colors duration-500 selection:bg-emerald-100 dark:selection:bg-emerald-900/30">
      <Toaster position="top-right" richColors closeButton expand={false} />
      <SuccessModal
        isOpen={success.isOpen}
        title={success.title}
        message={success.message}
        onClose={() => setSuccess({ ...success, isOpen: false })}
      />
      <SearchOverlay
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
      />

      {!isDashboard && (
        <nav className="fixed top-0 inset-x-0 z-[60] bg-white/80 dark:bg-stone-900/80 backdrop-blur-3xl border-b border-stone-200/50 dark:border-stone-800/50 px-10 py-6 flex justify-between items-center transition-all shadow-lg">
          <motion.div
            whileHover={{ scale: 1.02 }}
            className="text-3xl font-serif font-bold bg-gradient-to-r from-[#2D5A27] via-emerald-600 to-green-500 bg-clip-text text-transparent flex items-center gap-4 cursor-pointer group"
            onClick={() => setView("landing")}
          >
            <motion.div
              whileHover={{ rotate: 360 }}
              transition={{ duration: 0.6 }}
              className="p-3 bg-gradient-to-br from-[#2D5A27] via-emerald-600 to-[#1e3d19] text-white rounded-2xl group-hover:scale-110 transition-transform shadow-xl relative overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-tr from-white/20 to-transparent" />
              <Leaf size={26} className="relative z-10" />
            </motion.div>
            Earth&Harvest
          </motion.div>

          <div className="flex items-center gap-6">
            <motion.button
              onClick={() => setIsSearchOpen(true)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="p-4 bg-gradient-to-br from-stone-100 to-stone-50 dark:from-stone-800 dark:to-stone-900 rounded-2xl text-stone-500 hover:text-stone-900 dark:hover:text-white transition-all shadow-lg border border-stone-200/50 dark:border-stone-700/50"
            >
              <Search size={22} />
            </motion.button>

            <motion.button
              onClick={() => {
                setIsDarkMode(!isDarkMode);
                toast.success(
                  `${!isDarkMode ? "Dark" : "Light"} mode activated`,
                );
              }}
              whileHover={{ scale: 1.05, rotate: 180 }}
              whileTap={{ scale: 0.95 }}
              className="p-4 bg-gradient-to-br from-stone-100 to-stone-50 dark:from-stone-800 dark:to-stone-900 rounded-2xl transition-all shadow-lg border border-stone-200/50 dark:border-stone-700/50"
            >
              {isDarkMode ? (
                <Sun size={22} className="text-amber-500" />
              ) : (
                <Moon size={22} className="text-indigo-600" />
              )}
            </motion.button>

            <div className="h-10 w-px bg-stone-200 dark:bg-stone-800 hidden md:block" />

            <motion.button
              whileHover={{ scale: 1.02, y: -2 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => setView("login")}
              className="px-6 py-3 rounded-2xl font-bold transition-all duration-300 flex items-center justify-center gap-2.5 text-sm text-stone-500 hover:bg-stone-100/80 dark:hover:bg-stone-800/80 hover:text-stone-900 dark:hover:text-white font-black uppercase text-[11px] tracking-wider"
            >
              Login
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.02, y: -2 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => setView("signup")}
              className="px-6 py-3 rounded-2xl font-bold transition-all duration-300 flex items-center justify-center gap-2.5 text-sm bg-gradient-to-r from-violet-600 via-purple-600 to-fuchsia-600 text-white hover:from-violet-700 hover:to-fuchsia-700 shadow-lg shadow-purple-500/30 hover:shadow-xl hover:shadow-purple-500/50 font-black uppercase text-[11px] px-8 tracking-wider"
            >
              Join Now
            </motion.button>
          </div>
        </nav>
      )}

      <div className="flex">
        {isDashboard && (
          <Sidebar
            role={
              (view.split("-")[0].charAt(0).toUpperCase() +
                view.split("-")[0].slice(1)) as UserRole
            }
            setView={setView}
            subView={subView}
            setSubView={setSubView}
            onLogout={handleLogout}
          />
        )}

        <main
          className={`flex-1 transition-all duration-700 ${isDashboard ? "p-16 min-h-screen bg-gradient-to-br from-stone-50/50 to-stone-100/30 dark:from-stone-950/50 dark:to-stone-900/30 pt-24" : ""}`}
        >
          {isDashboard && (
            <div className="flex items-center gap-3 text-sm font-bold text-stone-400 mb-12">
              <motion.span
                whileHover={{ x: -2 }}
                className="hover:text-[#2D5A27] cursor-pointer transition-colors"
                onClick={() => setView("landing")}
              >
                Home
              </motion.span>
              <ChevronRight size={14} />
              <span className="text-stone-600 dark:text-stone-400 uppercase tracking-widest text-[11px] font-black">
                {view.replace("-", " ")}
              </span>
              <ChevronRight size={14} />
              <span className="text-[#2D5A27] uppercase tracking-widest text-[11px] font-black">
                {subView}
              </span>
            </div>
          )}

          <AnimatePresence mode="wait">
            <motion.div
              key={`${view}-${subView}`}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -30 }}
              transition={{ duration: 0.6, ease: "circOut" }}
            >
              {view === "landing" && (
                <LandingPage setView={setView} triggerSuccess={triggerSuccess} />
              )}
              {(view === "login" || view === "signup") && (
                <div className="pt-24">
                  <AuthPage
                    type={view}
                    setView={setView}
                    onAuthSuccess={handleAuthSuccess}
                  />
                </div>
              )}
              {isDashboard && renderSubPage()}
            </motion.div>
          </AnimatePresence>
        </main>
      </div>

      {!isDashboard && view === "landing" && (
        <footer className="py-40 bg-gradient-to-br from-white to-stone-50 dark:from-stone-900 dark:to-stone-950 border-t border-stone-200/50 dark:border-stone-800/50 text-center space-y-12 px-8 relative overflow-hidden">
          <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAxMCAwIEwgMCAwIDAgMTAiIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzIzNDYxZSIgc3Ryb2tlLW9wYWNpdHk9IjAuMDIiIHN0cm9rZS13aWR0aD0iMSIvPjwvcGF0dGVybj48L2RlZnM+PHJlY3Qgd2lkdGg9IjEwMCUiIGhlaWdodD0iMTAwJSIgZmlsbD0idXJsKCNncmlkKSIvPjwvc3ZnPg==')] opacity-30" />
          <div className="relative z-10">
            <p className="text-[10px] font-black uppercase tracking-[0.4em] text-stone-300 dark:text-stone-700">
              © 2024 Earth & Harvest • Empowering Rural Futures
            </p>
          </div>
        </footer>
      )}
    </div>
  );
}

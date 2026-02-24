import type { MarketPrice, ChartDataPoint, CategoryDataPoint } from "@/types";

export const MARKET_PRICES: MarketPrice[] = [
  {
    crop: "Wheat",
    price: "₹2,125",
    change: "+1.2%",
    trend: "up",
  },
  {
    crop: "Basmati",
    price: "₹4,500",
    change: "-0.4%",
    trend: "down",
  },
  {
    crop: "Mustard",
    price: "₹5,400",
    change: "+2.1%",
    trend: "up",
  },
  {
    crop: "Cotton",
    price: "₹8,200",
    change: "+0.8%",
    trend: "up",
  },
];

export const CHART_DATA: ChartDataPoint[] = [
  { month: "Jan", revenue: 45000, orders: 234, growth: 12 },
  { month: "Feb", revenue: 52000, orders: 289, growth: 15 },
  { month: "Mar", revenue: 48000, orders: 256, growth: 8 },
  { month: "Apr", revenue: 61000, orders: 312, growth: 22 },
  { month: "May", revenue: 58000, orders: 298, growth: 18 },
  { month: "Jun", revenue: 73000, orders: 367, growth: 28 },
];

export const CATEGORY_DATA: CategoryDataPoint[] = [
  { name: "Processed Foods", value: 45, color: "#2D5A27" },
  { name: "Wellness", value: 25, color: "#10b981" },
  { name: "Grains", value: 20, color: "#f59e0b" },
  { name: "Spices", value: 10, color: "#6366f1" },
];

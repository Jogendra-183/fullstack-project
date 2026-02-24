export interface Product {
  id: number;
  name: string;
  category: string;
  price: number;
  unit: string;
  seller: string;
  region: string;
  rating: number;
  stock: number;
  organic: boolean;
  trending: boolean;
  image: string;
}

export interface Collective {
  id: number;
  name: string;
  region: string;
  items: number;
  specialty: string;
  rating: number;
  members: number;
  image: string;
}

export interface MarketPrice {
  crop: string;
  price: string;
  change: string;
  trend: "up" | "down";
}

export interface ChartDataPoint {
  month: string;
  revenue: number;
  orders: number;
  growth: number;
}

export interface CategoryDataPoint {
  name: string;
  value: number;
  color: string;
}

export interface FilterState {
  category: string;
  region: string;
  organic: boolean;
  trending: boolean;
}

export interface SuccessState {
  isOpen: boolean;
  title: string;
  message: string;
}

export type ViewType =
  | "landing"
  | "login"
  | "signup"
  | "farmer-dash"
  | "buyer-dash"
  | "admin-dash";

export type FarmerSubView = "overview" | "add" | "inventory" | "messages";
export type BuyerSubView = "overview" | "wishlist" | "shipments";
export type AdminSubView = "overview" | "sellers";
export type SubViewType = FarmerSubView | BuyerSubView | AdminSubView;

export type UserRole = "Farmer" | "Buyer" | "Admin";

// User types
export interface User {
  id: number;
  email: string;
  name: string;
  role: UserRole;
  phone?: string;
  address?: string;
  walletBalance: number;
  restaurantId?: number;
  createdAt: string;
}

export type UserRole = "CUSTOMER" | "RESTAURANT" | "ADMIN" | "COURIER";

// Restaurant types
export interface Restaurant {
  id: number;
  name: string;
  address: string;
  phone?: string;
  image?: string;
  isOpen: boolean;
  openingTime?: string;
  closingTime?: string;
  ownerId: number;
  menuItems?: MenuItem[];
  createdAt: string;
}

// MenuItem types
export interface MenuItem {
  id: number;
  name: string;
  description?: string;
  price: number;
  image?: string;
  isAvailable: boolean;
  restaurantId: number;
  restaurant?: Restaurant;
  createdAt: string;
}

// Order types
export interface Order {
  id: number;
  userId: number;
  restaurantId: number;
  total: number;
  status: OrderStatus;
  paymentStatus: PaymentStatus;
  deliveryAddress?: string;
  user?: User;
  restaurant?: Restaurant;
  items?: OrderItem[];
  createdAt: string;
  updatedAt: string;
}

export type OrderStatus =
  | "PENDING"
  | "PREPARING"
  | "PICKED_UP"
  | "DELIVERED"
  | "CANCELLED";
export type PaymentStatus = "PENDING" | "PAID" | "FAILED" | "REFUNDED";

export interface OrderItem {
  id: number;
  orderId: number;
  menuItemId: number;
  quantity: number;
  price: number;
  menuItem?: MenuItem;
}

// Transaction types
export interface Transaction {
  id: number;
  userId: number;
  amount: number;
  type: TransactionType;
  status: PaymentStatus;
  reference?: string;
  createdAt: string;
}

export type TransactionType = "DEPOSIT" | "WITHDRAWAL" | "PAYMENT";

// Cart types (client-side only)
export interface CartItem {
  menuItem: MenuItem;
  quantity: number;
  restaurantId: number;
}

// API Request/Response types
export interface LoginRequest {
  email: string;
  password: string;
}

export interface RegisterRequest {
  email: string;
  password: string;
  name: string;
  role: UserRole;
  phone?: string;
  address?: string;
  restaurantName?: string;
  openingTime?: string;
  closingTime?: string;
}

export interface AuthResponse {
  token: string;
  user: User;
}

export interface CreateOrderRequest {
  restaurantId: number;
  items: {
    menuItemId: number;
    quantity: number;
    price: number;
  }[];
  total: number;
  deliveryAddress?: string;
}

export interface FundWalletRequest {
  amount: number;
}

export interface UpdateRestaurantRequest {
  isOpen?: boolean;
  openingTime?: string;
  closingTime?: string;
}

export interface CreateMenuItemRequest {
  name: string;
  description?: string;
  price: number;
  image?: string;
}

// Navigation types
export type RootStackParamList = {
  Login: undefined;
  Register: undefined;
  CustomerDashboard: undefined;
  RestaurantDashboard: undefined;
  RestaurantList: undefined;
  RestaurantDetail: { restaurantId: number };
  Cart: undefined;
  Wallet: undefined;
  OrderHistory: undefined;
  MenuManagement: undefined;
  RestaurantSettings: undefined;
};

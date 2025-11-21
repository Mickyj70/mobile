import axios, { AxiosInstance, AxiosError } from "axios";
import AsyncStorage from "@react-native-async-storage/async-storage";
import {
  AuthResponse,
  LoginRequest,
  RegisterRequest,
  Restaurant,
  CreateOrderRequest,
  Order,
  FundWalletRequest,
  Transaction,
  UpdateRestaurantRequest,
  CreateMenuItemRequest,
  MenuItem,
} from "../types";

// Update this to your backend URL
// For Android Emulator: http://10.0.2.2:3001/api
// For iOS Simulator: http://localhost:3001/api
// For Physical Device: http://YOUR_IP_ADDRESS:3001/api
const API_BASE_URL = "http://10.0.2.2:3001/api";

const TOKEN_KEY = "@urgent_meal_token";

class ApiService {
  private api: AxiosInstance;

  constructor() {
    this.api = axios.create({
      baseURL: API_BASE_URL,
      headers: {
        "Content-Type": "application/json",
      },
    });

    // Request interceptor to add token
    this.api.interceptors.request.use(
      async (config) => {
        const token = await AsyncStorage.getItem(TOKEN_KEY);
        if (token) {
          config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
      },
      (error) => Promise.reject(error)
    );

    // Response interceptor for error handling
    this.api.interceptors.response.use(
      (response) => response,
      (error: AxiosError) => {
        if (error.response?.status === 401) {
          // Token expired or invalid
          this.clearToken();
        }
        return Promise.reject(error);
      }
    );
  }

  // Token management
  async setToken(token: string): Promise<void> {
    await AsyncStorage.setItem(TOKEN_KEY, token);
  }

  async getToken(): Promise<string | null> {
    return await AsyncStorage.getItem(TOKEN_KEY);
  }

  async clearToken(): Promise<void> {
    await AsyncStorage.removeItem(TOKEN_KEY);
  }

  // Authentication endpoints
  async login(data: LoginRequest): Promise<AuthResponse> {
    const response = await this.api.post<AuthResponse>("/auth/login", data);
    await this.setToken(response.data.token);
    return response.data;
  }

  async register(data: RegisterRequest): Promise<AuthResponse> {
    const response = await this.api.post<AuthResponse>("/auth/register", data);
    await this.setToken(response.data.token);
    return response.data;
  }

  async logout(): Promise<void> {
    await this.clearToken();
  }

  // Restaurant endpoints
  async getRestaurants(): Promise<Restaurant[]> {
    const response = await this.api.get<Restaurant[]>("/restaurants");
    return response.data;
  }

  async updateRestaurant(data: UpdateRestaurantRequest): Promise<Restaurant> {
    const response = await this.api.put<Restaurant>(
      "/restaurants/control",
      data
    );
    return response.data;
  }

  async createMenuItem(data: CreateMenuItemRequest): Promise<MenuItem> {
    const response = await this.api.post<MenuItem>("/restaurants/menu", data);
    return response.data;
  }

  // Order endpoints
  async createOrder(data: CreateOrderRequest): Promise<Order> {
    const response = await this.api.post<Order>("/orders", data);
    return response.data;
  }

  // Wallet endpoints
  async fundWallet(
    data: FundWalletRequest
  ): Promise<{ success: boolean; transaction: Transaction }> {
    const response = await this.api.post("/wallet/fund", data);
    return response.data;
  }
}

export default new ApiService();

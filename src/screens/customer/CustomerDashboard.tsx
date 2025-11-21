import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  RefreshControl,
} from "react-native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { RootStackParamList } from "../../types";
import { Card } from "../../components";
import { useAuth } from "../../context/AuthContext";
import { useCart } from "../../context/CartContext";

type CustomerDashboardNavigationProp = NativeStackNavigationProp<
  RootStackParamList,
  "CustomerDashboard"
>;

interface Props {
  navigation: CustomerDashboardNavigationProp;
}

export default function CustomerDashboard({ navigation }: Props) {
  const { user, logout } = useAuth();
  const { getItemCount } = useCart();
  const [refreshing, setRefreshing] = useState(false);

  const onRefresh = async () => {
    setRefreshing(true);
    // Refresh data here
    setTimeout(() => setRefreshing(false), 1000);
  };

  const menuItems = [
    {
      title: "Browse Restaurants",
      icon: "🍽️",
      screen: "RestaurantList" as const,
      color: "bg-primary-500",
    },
    {
      title: "My Cart",
      icon: "🛒",
      screen: "Cart" as const,
      badge: getItemCount(),
      color: "bg-secondary-500",
    },
    {
      title: "My Wallet",
      icon: "💰",
      screen: "Wallet" as const,
      color: "bg-yellow-500",
    },
    {
      title: "Order History",
      icon: "📦",
      screen: "OrderHistory" as const,
      color: "bg-blue-500",
    },
  ];

  return (
    <ScrollView
      className="flex-1 bg-gray-50"
      refreshControl={
        <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
      }
    >
      {/* Header */}
      <View className="bg-primary-600 px-6 pt-12 pb-8 rounded-b-3xl">
        <View className="flex-row justify-between items-center mb-4">
          <View>
            <Text className="text-white/80 text-sm">Welcome back,</Text>
            <Text className="text-white text-2xl font-bold">{user?.name}</Text>
          </View>
          <TouchableOpacity
            onPress={logout}
            className="bg-white/20 px-4 py-2 rounded-lg"
          >
            <Text className="text-white font-medium">Logout</Text>
          </TouchableOpacity>
        </View>

        {/* Wallet Balance */}
        <Card variant="elevated" className="bg-white/10 border-white/20">
          <View className="flex-row justify-between items-center">
            <View>
              <Text className="text-white/80 text-sm">Wallet Balance</Text>
              <Text className="text-white text-3xl font-bold">
                ₦{user?.walletBalance.toFixed(2)}
              </Text>
            </View>
            <TouchableOpacity
              onPress={() => navigation.navigate("Wallet")}
              className="bg-white px-4 py-2 rounded-lg"
            >
              <Text className="text-primary-600 font-semibold">Fund</Text>
            </TouchableOpacity>
          </View>
        </Card>
      </View>

      {/* Menu Grid */}
      <View className="px-6 py-6">
        <Text className="text-xl font-bold text-gray-800 mb-4">
          Quick Actions
        </Text>
        <View className="flex-row flex-wrap -mx-2">
          {menuItems.map((item, index) => (
            <TouchableOpacity
              key={index}
              onPress={() => navigation.navigate(item.screen)}
              className="w-1/2 px-2 mb-4"
            >
              <Card variant="elevated" className="items-center py-6 relative">
                {item.badge ? (
                  <View className="absolute top-2 right-2 bg-red-500 rounded-full w-6 h-6 items-center justify-center">
                    <Text className="text-white text-xs font-bold">
                      {item.badge}
                    </Text>
                  </View>
                ) : null}
                <View
                  className={`${item.color} w-16 h-16 rounded-full items-center justify-center mb-3`}
                >
                  <Text className="text-3xl">{item.icon}</Text>
                </View>
                <Text className="text-gray-800 font-semibold text-center">
                  {item.title}
                </Text>
              </Card>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      {/* Recent Orders Section */}
      <View className="px-6 pb-6">
        <Text className="text-xl font-bold text-gray-800 mb-4">
          Recent Orders
        </Text>
        <Card>
          <Text className="text-gray-500 text-center py-4">
            No recent orders
          </Text>
        </Card>
      </View>
    </ScrollView>
  );
}

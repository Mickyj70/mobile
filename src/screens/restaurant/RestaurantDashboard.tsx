import React, { useState } from "react";
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Switch,
  RefreshControl,
} from "react-native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { RootStackParamList } from "../../types";
import { Card } from "../../components";
import { useAuth } from "../../context/AuthContext";

type RestaurantDashboardNavigationProp = NativeStackNavigationProp<
  RootStackParamList,
  "RestaurantDashboard"
>;

interface Props {
  navigation: RestaurantDashboardNavigationProp;
}

export default function RestaurantDashboard({ navigation }: Props) {
  const { user, logout } = useAuth();
  const [isOpen, setIsOpen] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const onRefresh = async () => {
    setRefreshing(true);
    // Refresh data here
    setTimeout(() => setRefreshing(false), 1000);
  };

  const stats = [
    { label: "Pending Orders", value: "0", icon: "📋", color: "bg-orange-500" },
    { label: "Total Orders", value: "0", icon: "📦", color: "bg-blue-500" },
    { label: "Menu Items", value: "0", icon: "🍔", color: "bg-green-500" },
    { label: "Revenue", value: "₦0", icon: "💰", color: "bg-purple-500" },
  ];

  const menuActions = [
    { title: "Manage Menu", icon: "📝", screen: "MenuManagement" as const },
    { title: "Settings", icon: "⚙️", screen: "RestaurantSettings" as const },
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
          <View className="flex-1">
            <Text className="text-white/80 text-sm">Restaurant Dashboard</Text>
            <Text className="text-white text-2xl font-bold">{user?.name}</Text>
          </View>
          <TouchableOpacity
            onPress={logout}
            className="bg-white/20 px-4 py-2 rounded-lg"
          >
            <Text className="text-white font-medium">Logout</Text>
          </TouchableOpacity>
        </View>

        {/* Restaurant Status */}
        <Card variant="elevated" className="bg-white/10 border-white/20">
          <View className="flex-row justify-between items-center">
            <View>
              <Text className="text-white/80 text-sm">Restaurant Status</Text>
              <Text
                className={`text-2xl font-bold ${
                  isOpen ? "text-green-300" : "text-red-300"
                }`}
              >
                {isOpen ? "Open" : "Closed"}
              </Text>
            </View>
            <Switch
              value={isOpen}
              onValueChange={setIsOpen}
              trackColor={{ false: "#767577", true: "#22c55e" }}
              thumbColor={isOpen ? "#ffffff" : "#f4f3f4"}
            />
          </View>
        </Card>
      </View>

      {/* Stats Grid */}
      <View className="px-6 py-6">
        <Text className="text-xl font-bold text-gray-800 mb-4">Overview</Text>
        <View className="flex-row flex-wrap -mx-2">
          {stats.map((stat, index) => (
            <View key={index} className="w-1/2 px-2 mb-4">
              <Card variant="elevated">
                <View
                  className={`${stat.color} w-12 h-12 rounded-full items-center justify-center mb-2`}
                >
                  <Text className="text-2xl">{stat.icon}</Text>
                </View>
                <Text className="text-gray-600 text-sm">{stat.label}</Text>
                <Text className="text-gray-900 text-2xl font-bold">
                  {stat.value}
                </Text>
              </Card>
            </View>
          ))}
        </View>
      </View>

      {/* Quick Actions */}
      <View className="px-6 pb-6">
        <Text className="text-xl font-bold text-gray-800 mb-4">
          Quick Actions
        </Text>
        {menuActions.map((action, index) => (
          <TouchableOpacity
            key={index}
            onPress={() => navigation.navigate(action.screen)}
            className="mb-3"
          >
            <Card variant="elevated">
              <View className="flex-row items-center">
                <Text className="text-3xl mr-4">{action.icon}</Text>
                <Text className="text-gray-800 font-semibold text-lg flex-1">
                  {action.title}
                </Text>
                <Text className="text-gray-400 text-xl">›</Text>
              </View>
            </Card>
          </TouchableOpacity>
        ))}
      </View>
    </ScrollView>
  );
}

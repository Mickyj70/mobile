import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { RootStackParamList } from "../types";
import { useAuth } from "../context/AuthContext";

// Auth Screens
import LoginScreen from "../screens/LoginScreen";
import RegisterScreen from "../screens/RegisterScreen";

// Customer Screens
import CustomerDashboard from "../screens/customer/CustomerDashboard";
import RestaurantListScreen from "../screens/customer/RestaurantListScreen";
import RestaurantDetailScreen from "../screens/customer/RestaurantDetailScreen";
import CartScreen from "../screens/customer/CartScreen";
import WalletScreen from "../screens/customer/WalletScreen";

// Restaurant Screens
import RestaurantDashboard from "../screens/restaurant/RestaurantDashboard";

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function AppNavigator() {
  const { user, isLoading } = useAuth();

  if (isLoading) {
    return null; // Or a loading screen
  }

  return (
    <NavigationContainer>
      <Stack.Navigator
        screenOptions={{
          headerShown: false,
        }}
      >
        {!user ? (
          // Auth Stack
          <>
            <Stack.Screen name="Login" component={LoginScreen} />
            <Stack.Screen name="Register" component={RegisterScreen} />
          </>
        ) : user.role === "RESTAURANT" ? (
          // Restaurant Stack
          <>
            <Stack.Screen
              name="RestaurantDashboard"
              component={RestaurantDashboard}
            />
          </>
        ) : (
          // Customer Stack
          <>
            <Stack.Screen
              name="CustomerDashboard"
              component={CustomerDashboard}
            />
            <Stack.Screen
              name="RestaurantList"
              component={RestaurantListScreen}
            />
            <Stack.Screen
              name="RestaurantDetail"
              component={RestaurantDetailScreen}
            />
            <Stack.Screen name="Cart" component={CartScreen} />
            <Stack.Screen name="Wallet" component={WalletScreen} />
          </>
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
}

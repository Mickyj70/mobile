import React, { useState } from "react";
import { View, Text, ScrollView, TouchableOpacity, Alert } from "react-native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { RootStackParamList } from "../../types";
import { Button, Card } from "../../components";
import { useCart } from "../../context/CartContext";
import { useAuth } from "../../context/AuthContext";
import apiService from "../../services/api";

type CartScreenNavigationProp = NativeStackNavigationProp<
  RootStackParamList,
  "Cart"
>;

interface Props {
  navigation: CartScreenNavigationProp;
}

export default function CartScreen({ navigation }: Props) {
  const { items, updateQuantity, removeItem, clearCart, getTotal } = useCart();
  const { user } = useAuth();
  const [loading, setLoading] = useState(false);

  const handlePlaceOrder = async () => {
    if (items.length === 0) {
      Alert.alert("Error", "Your cart is empty");
      return;
    }

    const total = getTotal();
    if (user && user.walletBalance < total) {
      Alert.alert(
        "Insufficient Balance",
        "Please fund your wallet to complete this order",
        [
          { text: "Cancel", style: "cancel" },
          { text: "Fund Wallet", onPress: () => navigation.navigate("Wallet") },
        ]
      );
      return;
    }

    setLoading(true);
    try {
      const orderData = {
        restaurantId: items[0].restaurantId,
        items: items.map((item) => ({
          menuItemId: item.menuItem.id,
          quantity: item.quantity,
          price: item.menuItem.price,
        })),
        total,
      };

      await apiService.createOrder(orderData);
      Alert.alert("Success", "Order placed successfully!");
      clearCart();
      navigation.navigate("CustomerDashboard");
    } catch (error: any) {
      Alert.alert(
        "Order Failed",
        error.response?.data?.statusMessage || "Failed to place order"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <View className="flex-1 bg-gray-50">
      {/* Header */}
      <View className="bg-primary-600 px-6 pt-12 pb-6 rounded-b-3xl">
        <Text className="text-white text-3xl font-bold">My Cart</Text>
        <Text className="text-white/80 mt-1">{items.length} items</Text>
      </View>

      {items.length === 0 ? (
        <View className="flex-1 justify-center items-center px-6">
          <Text className="text-6xl mb-4">🛒</Text>
          <Text className="text-gray-800 text-xl font-bold mb-2">
            Your cart is empty
          </Text>
          <Text className="text-gray-600 text-center mb-6">
            Browse restaurants and add items to your cart
          </Text>
          <Button
            title="Browse Restaurants"
            onPress={() => navigation.navigate("RestaurantList")}
          />
        </View>
      ) : (
        <>
          <ScrollView className="flex-1 px-6 py-4">
            {items.map((item) => (
              <Card key={item.menuItem.id} className="mb-3">
                <View className="flex-row items-center">
                  {/* Item Info */}
                  <View className="flex-1">
                    <Text className="text-gray-800 font-semibold text-lg">
                      {item.menuItem.name}
                    </Text>
                    <Text className="text-primary-600 font-bold text-lg">
                      ₦{item.menuItem.price.toFixed(2)}
                    </Text>
                  </View>

                  {/* Quantity Controls */}
                  <View className="flex-row items-center">
                    <TouchableOpacity
                      onPress={() =>
                        updateQuantity(item.menuItem.id, item.quantity - 1)
                      }
                      className="bg-gray-200 w-8 h-8 rounded-full items-center justify-center"
                    >
                      <Text className="text-gray-700 font-bold">-</Text>
                    </TouchableOpacity>
                    <Text className="mx-4 text-gray-800 font-semibold">
                      {item.quantity}
                    </Text>
                    <TouchableOpacity
                      onPress={() =>
                        updateQuantity(item.menuItem.id, item.quantity + 1)
                      }
                      className="bg-primary-600 w-8 h-8 rounded-full items-center justify-center"
                    >
                      <Text className="text-white font-bold">+</Text>
                    </TouchableOpacity>
                  </View>

                  {/* Remove Button */}
                  <TouchableOpacity
                    onPress={() => removeItem(item.menuItem.id)}
                    className="ml-3"
                  >
                    <Text className="text-red-500 text-xl">🗑️</Text>
                  </TouchableOpacity>
                </View>
              </Card>
            ))}
          </ScrollView>

          {/* Footer */}
          <View className="bg-white px-6 py-4 border-t border-gray-200">
            <View className="flex-row justify-between items-center mb-4">
              <Text className="text-gray-600 text-lg">Total</Text>
              <Text className="text-gray-900 text-2xl font-bold">
                ₦{getTotal().toFixed(2)}
              </Text>
            </View>
            <Button
              title="Place Order"
              onPress={handlePlaceOrder}
              loading={loading}
              size="lg"
            />
          </View>
        </>
      )}
    </View>
  );
}

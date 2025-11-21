import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  ActivityIndicator,
  Alert,
} from "react-native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { RouteProp } from "@react-navigation/native";
import { RootStackParamList, Restaurant, MenuItem } from "../../types";
import { Button, Card } from "../../components";
import { useCart } from "../../context/CartContext";
import apiService from "../../services/api";

type RestaurantDetailNavigationProp = NativeStackNavigationProp<
  RootStackParamList,
  "RestaurantDetail"
>;
type RestaurantDetailRouteProp = RouteProp<
  RootStackParamList,
  "RestaurantDetail"
>;

interface Props {
  navigation: RestaurantDetailNavigationProp;
  route: RestaurantDetailRouteProp;
}

export default function RestaurantDetailScreen({ navigation, route }: Props) {
  const { restaurantId } = route.params;
  const [restaurant, setRestaurant] = useState<Restaurant | null>(null);
  const [loading, setLoading] = useState(true);
  const { addItem, getItemCount } = useCart();

  useEffect(() => {
    fetchRestaurantDetails();
  }, []);

  const fetchRestaurantDetails = async () => {
    try {
      // For now, fetch from restaurants list
      // In a real app, you'd have a specific endpoint for restaurant details
      const restaurants = await apiService.getRestaurants();
      const found = restaurants.find((r) => r.id === restaurantId);
      setRestaurant(found || null);
    } catch (error) {
      console.error("Failed to fetch restaurant:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleAddToCart = (menuItem: MenuItem) => {
    if (restaurant) {
      addItem(menuItem, restaurant.id);
      Alert.alert("Success", `${menuItem.name} added to cart`);
    }
  };

  if (loading) {
    return (
      <View className="flex-1 bg-gray-50 justify-center items-center">
        <ActivityIndicator size="large" color="#dc2626" />
      </View>
    );
  }

  if (!restaurant) {
    return (
      <View className="flex-1 bg-gray-50 justify-center items-center px-6">
        <Text className="text-gray-800 text-xl font-bold mb-2">
          Restaurant not found
        </Text>
        <Button title="Go Back" onPress={() => navigation.goBack()} />
      </View>
    );
  }

  return (
    <View className="flex-1 bg-gray-50">
      {/* Header */}
      <View className="bg-primary-600 px-6 pt-12 pb-6 rounded-b-3xl">
        <TouchableOpacity onPress={() => navigation.goBack()} className="mb-4">
          <Text className="text-white text-lg">← Back</Text>
        </TouchableOpacity>
        <Text className="text-white text-3xl font-bold">{restaurant.name}</Text>
        <Text className="text-white/80 mt-1">{restaurant.address}</Text>
        <View className="flex-row items-center mt-2">
          <View
            className={`px-3 py-1 rounded-full ${
              restaurant.isOpen ? "bg-green-500" : "bg-red-500"
            }`}
          >
            <Text className="text-white font-semibold text-sm">
              {restaurant.isOpen ? "Open" : "Closed"}
            </Text>
          </View>
          {restaurant.openingTime && restaurant.closingTime && (
            <Text className="text-white/80 ml-3">
              {restaurant.openingTime} - {restaurant.closingTime}
            </Text>
          )}
        </View>
      </View>

      <ScrollView className="flex-1 px-6 py-4">
        <Text className="text-xl font-bold text-gray-800 mb-4">Menu</Text>

        {!restaurant.menuItems || restaurant.menuItems.length === 0 ? (
          <Card>
            <Text className="text-gray-500 text-center py-8">
              No menu items available
            </Text>
          </Card>
        ) : (
          restaurant.menuItems.map((item) => (
            <Card key={item.id} className="mb-3">
              <View className="flex-row">
                <View className="flex-1">
                  <Text className="text-lg font-bold text-gray-800">
                    {item.name}
                  </Text>
                  {item.description && (
                    <Text
                      className="text-gray-600 text-sm mt-1"
                      numberOfLines={2}
                    >
                      {item.description}
                    </Text>
                  )}
                  <Text className="text-primary-600 font-bold text-xl mt-2">
                    ₦{item.price.toFixed(2)}
                  </Text>
                </View>
                <View className="ml-3 justify-center">
                  <Button
                    title="Add"
                    size="sm"
                    onPress={() => handleAddToCart(item)}
                    disabled={!item.isAvailable || !restaurant.isOpen}
                  />
                  {!item.isAvailable && (
                    <Text className="text-red-500 text-xs mt-1">
                      Unavailable
                    </Text>
                  )}
                </View>
              </View>
            </Card>
          ))
        )}
      </ScrollView>

      {/* Cart Button */}
      {getItemCount() > 0 && (
        <View className="bg-white px-6 py-4 border-t border-gray-200">
          <Button
            title={`View Cart (${getItemCount()} items)`}
            onPress={() => navigation.navigate("Cart")}
            size="lg"
          />
        </View>
      )}
    </View>
  );
}

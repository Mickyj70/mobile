import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  RefreshControl,
  ActivityIndicator,
  Image,
} from "react-native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { RootStackParamList, Restaurant } from "../../types";
import { Card } from "../../components";
import apiService from "../../services/api";

type RestaurantListNavigationProp = NativeStackNavigationProp<
  RootStackParamList,
  "RestaurantList"
>;

interface Props {
  navigation: RestaurantListNavigationProp;
}

export default function RestaurantListScreen({ navigation }: Props) {
  const [restaurants, setRestaurants] = useState<Restaurant[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    fetchRestaurants();
  }, []);

  const fetchRestaurants = async () => {
    try {
      const data = await apiService.getRestaurants();
      setRestaurants(data);
    } catch (error) {
      console.error("Failed to fetch restaurants:", error);
    } finally {
      setLoading(false);
    }
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await fetchRestaurants();
    setRefreshing(false);
  };

  if (loading) {
    return (
      <View className="flex-1 bg-gray-50 justify-center items-center">
        <ActivityIndicator size="large" color="#dc2626" />
      </View>
    );
  }

  return (
    <View className="flex-1 bg-gray-50">
      {/* Header */}
      <View className="bg-primary-600 px-6 pt-12 pb-6 rounded-b-3xl">
        <Text className="text-white text-3xl font-bold">Restaurants</Text>
        <Text className="text-white/80 mt-1">Find your favorite meals</Text>
      </View>

      <ScrollView
        className="flex-1 px-6 py-4"
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
      >
        {restaurants.length === 0 ? (
          <Card className="mt-4">
            <Text className="text-gray-500 text-center py-8">
              No restaurants available at the moment
            </Text>
          </Card>
        ) : (
          restaurants.map((restaurant) => (
            <TouchableOpacity
              key={restaurant.id}
              onPress={() =>
                navigation.navigate("RestaurantDetail", {
                  restaurantId: restaurant.id,
                })
              }
              className="mb-4"
            >
              <Card variant="elevated">
                <View className="flex-row">
                  {/* Restaurant Image */}
                  <View className="w-24 h-24 bg-gray-200 rounded-lg mr-4 items-center justify-center">
                    {restaurant.image ? (
                      <Image
                        source={{ uri: restaurant.image }}
                        className="w-full h-full rounded-lg"
                      />
                    ) : (
                      <Text className="text-4xl">🍽️</Text>
                    )}
                  </View>

                  {/* Restaurant Info */}
                  <View className="flex-1">
                    <View className="flex-row justify-between items-start mb-1">
                      <Text className="text-lg font-bold text-gray-800 flex-1">
                        {restaurant.name}
                      </Text>
                      <View
                        className={`px-2 py-1 rounded ${
                          restaurant.isOpen ? "bg-green-100" : "bg-red-100"
                        }`}
                      >
                        <Text
                          className={`text-xs font-semibold ${
                            restaurant.isOpen
                              ? "text-green-700"
                              : "text-red-700"
                          }`}
                        >
                          {restaurant.isOpen ? "Open" : "Closed"}
                        </Text>
                      </View>
                    </View>

                    <Text
                      className="text-gray-600 text-sm mb-2"
                      numberOfLines={2}
                    >
                      {restaurant.address}
                    </Text>

                    {restaurant.openingTime && restaurant.closingTime && (
                      <Text className="text-gray-500 text-xs">
                        ⏰ {restaurant.openingTime} - {restaurant.closingTime}
                      </Text>
                    )}
                  </View>
                </View>
              </Card>
            </TouchableOpacity>
          ))
        )}
      </ScrollView>
    </View>
  );
}

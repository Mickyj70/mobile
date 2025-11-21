import React, { useState } from "react";
import {
  View,
  Text,
  Alert,
  ScrollView,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { RootStackParamList, UserRole } from "../types";
import { Button, Input } from "../components";
import { useAuth } from "../context/AuthContext";

type RegisterScreenNavigationProp = NativeStackNavigationProp<
  RootStackParamList,
  "Register"
>;

interface Props {
  navigation: RegisterScreenNavigationProp;
}

export default function RegisterScreen({ navigation }: Props) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [role, setRole] = useState<UserRole>("CUSTOMER");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [restaurantName, setRestaurantName] = useState("");
  const [loading, setLoading] = useState(false);
  const { register, user } = useAuth();

  const handleRegister = async () => {
    if (!email || !password || !name) {
      Alert.alert("Error", "Please fill in all required fields");
      return;
    }

    if (role === "RESTAURANT" && !restaurantName) {
      Alert.alert("Error", "Please enter your restaurant name");
      return;
    }

    setLoading(true);
    try {
      const payload = {
        email,
        password,
        name,
        role,
        phone,
        address,
        ...(role === "RESTAURANT" && { restaurantName }),
      };

      await register(payload);
      Alert.alert("Success", "Account created successfully!");
    } catch (error: any) {
      Alert.alert(
        "Registration Failed",
        error.response?.data?.statusMessage || "Something went wrong"
      );
    } finally {
      setLoading(false);
    }
  };

  // Navigate based on user role after registration
  React.useEffect(() => {
    if (user) {
      if (user.role === "RESTAURANT") {
        navigation.replace("RestaurantDashboard");
      } else {
        navigation.replace("CustomerDashboard");
      }
    }
  }, [user]);

  const roles: { value: UserRole; label: string; icon: string }[] = [
    { value: "CUSTOMER", label: "Customer", icon: "👤" },
    { value: "RESTAURANT", label: "Restaurant", icon: "🍽️" },
    { value: "COURIER", label: "Courier", icon: "🏍️" },
  ];

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      className="flex-1 bg-gray-50"
    >
      <ScrollView
        contentContainerStyle={{ flexGrow: 1 }}
        keyboardShouldPersistTaps="handled"
        className="px-6 py-8"
      >
        <Text className="text-3xl font-bold text-gray-800 mb-2">
          Create Account
        </Text>
        <Text className="text-gray-600 mb-6">Join Urgent Meal today</Text>

        <Input
          label="Full Name *"
          placeholder="Enter your full name"
          value={name}
          onChangeText={setName}
        />

        <Input
          label="Email *"
          placeholder="Enter your email"
          value={email}
          onChangeText={setEmail}
          autoCapitalize="none"
          keyboardType="email-address"
        />

        <Input
          label="Password *"
          placeholder="Enter your password"
          value={password}
          onChangeText={setPassword}
          secureTextEntry
        />

        <Input
          label="Phone"
          placeholder="Enter your phone number"
          value={phone}
          onChangeText={setPhone}
          keyboardType="phone-pad"
        />

        <Input
          label="Address"
          placeholder="Enter your address"
          value={address}
          onChangeText={setAddress}
        />

        {/* Role Selection */}
        <View className="mb-4">
          <Text className="text-gray-700 font-medium mb-2">I am a: *</Text>
          <View className="flex-row justify-between">
            {roles.map((r) => (
              <TouchableOpacity
                key={r.value}
                onPress={() => setRole(r.value)}
                className={`flex-1 mx-1 p-4 rounded-lg border-2 items-center ${
                  role === r.value
                    ? "border-primary-600 bg-primary-50"
                    : "border-gray-300 bg-white"
                }`}
              >
                <Text className="text-2xl mb-1">{r.icon}</Text>
                <Text
                  className={`text-sm font-medium ${
                    role === r.value ? "text-primary-600" : "text-gray-600"
                  }`}
                >
                  {r.label}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Restaurant-specific fields */}
        {role === "RESTAURANT" && (
          <Input
            label="Restaurant Name *"
            placeholder="Enter your restaurant name"
            value={restaurantName}
            onChangeText={setRestaurantName}
          />
        )}

        <Button
          title="Create Account"
          onPress={handleRegister}
          loading={loading}
          size="lg"
          className="mt-4"
        />

        <TouchableOpacity
          onPress={() => navigation.goBack()}
          className="mt-6 items-center"
        >
          <Text className="text-gray-600">
            Already have an account?{" "}
            <Text className="text-primary-600 font-semibold">Login</Text>
          </Text>
        </TouchableOpacity>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

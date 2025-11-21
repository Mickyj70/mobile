import React, { useState } from "react";
import {
  View,
  Text,
  Alert,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
} from "react-native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { RootStackParamList } from "../types";
import { Button, Input } from "../components";
import { useAuth } from "../context/AuthContext";

type LoginScreenNavigationProp = NativeStackNavigationProp<
  RootStackParamList,
  "Login"
>;

interface Props {
  navigation: LoginScreenNavigationProp;
}

export default function LoginScreen({ navigation }: Props) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const { login, user } = useAuth();

  const handleLogin = async () => {
    if (!email || !password) {
      Alert.alert("Error", "Please fill in all fields");
      return;
    }

    setLoading(true);
    try {
      await login(email, password);

      // Navigation will be handled by App.tsx based on user role
    } catch (error: any) {
      Alert.alert(
        "Login Failed",
        error.response?.data?.statusMessage || "Invalid credentials"
      );
    } finally {
      setLoading(false);
    }
  };

  // Navigate based on user role after login
  React.useEffect(() => {
    if (user) {
      if (user.role === "RESTAURANT") {
        navigation.replace("RestaurantDashboard");
      } else {
        navigation.replace("CustomerDashboard");
      }
    }
  }, [user]);

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      className="flex-1"
    >
      <ScrollView
        contentContainerStyle={{ flexGrow: 1 }}
        keyboardShouldPersistTaps="handled"
      >
        <View className="flex-1 bg-gradient-to-b from-primary-500 to-primary-700">
          {/* Header Section */}
          <View className="flex-1 justify-center items-center px-6 pt-20">
            <View className="bg-white/10 rounded-full p-6 mb-6">
              <Text className="text-6xl">🍔</Text>
            </View>
            <Text className="text-4xl font-bold text-white mb-2">
              Urgent Meal
            </Text>
            <Text className="text-white/80 text-center mb-8">
              Delicious food delivered to your doorstep
            </Text>
          </View>

          {/* Form Section */}
          <View className="bg-white rounded-t-3xl px-6 py-8">
            <Text className="text-2xl font-bold text-gray-800 mb-6">
              Welcome Back
            </Text>

            <Input
              label="Email"
              placeholder="Enter your email"
              value={email}
              onChangeText={setEmail}
              autoCapitalize="none"
              keyboardType="email-address"
            />

            <Input
              label="Password"
              placeholder="Enter your password"
              value={password}
              onChangeText={setPassword}
              secureTextEntry
            />

            <Button
              title="Login"
              onPress={handleLogin}
              loading={loading}
              size="lg"
              className="mt-4"
            />

            <TouchableOpacity
              onPress={() => navigation.navigate("Register")}
              className="mt-6 items-center"
            >
              <Text className="text-gray-600">
                Don't have an account?{" "}
                <Text className="text-primary-600 font-semibold">Sign Up</Text>
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

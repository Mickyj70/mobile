import React, { useState } from "react";
import { View, Text, ScrollView, Alert } from "react-native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { RootStackParamList } from "../../types";
import { Button, Card, Input } from "../../components";
import { useAuth } from "../../context/AuthContext";
import apiService from "../../services/api";

type WalletScreenNavigationProp = NativeStackNavigationProp<
  RootStackParamList,
  "Wallet"
>;

interface Props {
  navigation: WalletScreenNavigationProp;
}

export default function WalletScreen({ navigation }: Props) {
  const { user, updateUser } = useAuth();
  const [amount, setAmount] = useState("");
  const [loading, setLoading] = useState(false);

  const handleFundWallet = async () => {
    const fundAmount = parseFloat(amount);

    if (!fundAmount || fundAmount <= 0) {
      Alert.alert("Error", "Please enter a valid amount");
      return;
    }

    setLoading(true);
    try {
      const response = await apiService.fundWallet({ amount: fundAmount });

      if (response.success && user) {
        // Update user balance
        updateUser({
          ...user,
          walletBalance: user.walletBalance + fundAmount,
        });

        Alert.alert(
          "Success",
          `₦${fundAmount.toFixed(2)} added to your wallet`
        );
        setAmount("");
      }
    } catch (error: any) {
      Alert.alert(
        "Failed",
        error.response?.data?.statusMessage || "Failed to fund wallet"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <View className="flex-1 bg-gray-50">
      {/* Header */}
      <View className="bg-primary-600 px-6 pt-12 pb-6 rounded-b-3xl">
        <Text className="text-white text-3xl font-bold">My Wallet</Text>
        <Text className="text-white/80 mt-1">Manage your balance</Text>
      </View>

      <ScrollView className="flex-1 px-6 py-6">
        {/* Balance Card */}
        <Card variant="elevated" className="mb-6">
          <Text className="text-gray-600 text-sm mb-2">Current Balance</Text>
          <Text className="text-gray-900 text-4xl font-bold mb-4">
            ₦{user?.walletBalance.toFixed(2)}
          </Text>
          <View className="h-px bg-gray-200 my-4" />
          <Text className="text-gray-500 text-sm">
            Use your wallet balance to pay for orders
          </Text>
        </Card>

        {/* Fund Wallet Section */}
        <Card className="mb-6">
          <Text className="text-gray-800 text-xl font-bold mb-4">
            Fund Wallet
          </Text>

          <Input
            label="Amount"
            placeholder="Enter amount"
            value={amount}
            onChangeText={setAmount}
            keyboardType="numeric"
          />

          {/* Quick Amount Buttons */}
          <View className="flex-row flex-wrap -mx-1 mb-4">
            {[500, 1000, 2000, 5000].map((quickAmount) => (
              <View key={quickAmount} className="w-1/4 px-1">
                <Button
                  title={`₦${quickAmount}`}
                  variant="outline"
                  size="sm"
                  onPress={() => setAmount(quickAmount.toString())}
                />
              </View>
            ))}
          </View>

          <Button
            title="Fund Wallet"
            onPress={handleFundWallet}
            loading={loading}
            size="lg"
          />
        </Card>

        {/* Transaction History */}
        <Card>
          <Text className="text-gray-800 text-xl font-bold mb-4">
            Recent Transactions
          </Text>
          <Text className="text-gray-500 text-center py-4">
            No transactions yet
          </Text>
        </Card>
      </ScrollView>
    </View>
  );
}

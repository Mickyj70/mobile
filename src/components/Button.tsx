import React from "react";
import {
  TouchableOpacity,
  Text,
  ActivityIndicator,
  TouchableOpacityProps,
} from "react-native";

interface ButtonProps extends TouchableOpacityProps {
  title: string;
  variant?: "primary" | "secondary" | "outline";
  loading?: boolean;
  size?: "sm" | "md" | "lg";
}

export const Button: React.FC<ButtonProps> = ({
  title,
  variant = "primary",
  loading = false,
  size = "md",
  disabled,
  ...props
}) => {
  const baseClasses = "rounded-lg items-center justify-center flex-row";

  const variantClasses = {
    primary: "bg-primary-600",
    secondary: "bg-secondary-600",
    outline: "border-2 border-primary-600 bg-transparent",
  };

  const sizeClasses = {
    sm: "px-4 py-2",
    md: "px-6 py-3",
    lg: "px-8 py-4",
  };

  const textSizeClasses = {
    sm: "text-sm",
    md: "text-base",
    lg: "text-lg",
  };

  const textColorClasses = {
    primary: "text-white",
    secondary: "text-white",
    outline: "text-primary-600",
  };

  const disabledClasses = disabled || loading ? "opacity-50" : "";

  return (
    <TouchableOpacity
      className={`${baseClasses} ${variantClasses[variant]} ${sizeClasses[size]} ${disabledClasses}`}
      disabled={disabled || loading}
      {...props}
    >
      {loading ? (
        <ActivityIndicator
          color={variant === "outline" ? "#dc2626" : "#ffffff"}
        />
      ) : (
        <Text
          className={`font-semibold ${textSizeClasses[size]} ${textColorClasses[variant]}`}
        >
          {title}
        </Text>
      )}
    </TouchableOpacity>
  );
};

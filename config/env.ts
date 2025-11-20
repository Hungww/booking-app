// API URL from environment variables
// Set EXPO_PUBLIC_API_URL in .env file
// For physical devices, use your computer's IP address instead of localhost
// Example: EXPO_PUBLIC_API_URL=http://192.168.1.100:3000
export const API_URL = process.env.EXPO_PUBLIC_API_URL || "http://localhost:3000";

export const config = {
    API_URL,
};


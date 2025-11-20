import { useState } from "react";
import { useRouter } from "expo-router";
import { Alert } from "react-native";
import { useAddBooking } from "@/hooks/booking/useAddBooking";
import type { BookingData } from "@/services/booking";
import { AddBookingScreenView } from "./AddBookingScreenView";

export default function AddBookingScreenContainer() {
  const router = useRouter();
  const addBookingMutation = useAddBooking();

  const [formData, setFormData] = useState<BookingData>({
    fullName: "",
    phoneNumber: "",
    pickupLocation: "",
    dropoffLocation: "",
    numberOfBags: 1,
  });

  const handleFieldChange = (field: keyof BookingData, value: string | number) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = () => {
    // Basic validation
    if (
      !formData.fullName.trim() ||
      !formData.phoneNumber.trim() ||
      !formData.pickupLocation.trim() ||
      !formData.dropoffLocation.trim()
    ) {
      Alert.alert("Error", "Please fill in all fields");
      return;
    }

    addBookingMutation.mutate(formData, {
      onSuccess: (booking) => {
        // Replace the add-booking screen with the detail screen
        // This ensures back button goes to home screen
        router.replace(`/booking/${booking.id}`);
      },
      onError: (error) => {
        Alert.alert("Error", error.message || "Failed to create booking");
      },
    });
  };

  return (
    <AddBookingScreenView
      formData={formData}
      isLoading={addBookingMutation.isPending}
      onFieldChange={handleFieldChange}
      onSubmit={handleSubmit}
    />
  );
}


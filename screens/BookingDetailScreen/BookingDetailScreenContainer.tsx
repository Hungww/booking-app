import { useLocalSearchParams } from "expo-router";
import { Alert } from "react-native";
import * as Clipboard from "expo-clipboard";
import { useBookingList } from "@/hooks/booking/useBookingList";
import { useUpdateBookingStatus } from "@/hooks/booking/useUpdateBookingStatus";
import { BookingDetailScreenView } from "./BookingDetailScreenView";

export default function BookingDetailScreenContainer() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { data: bookings, isLoading } = useBookingList();
  const updateStatusMutation = useUpdateBookingStatus();

  const booking = bookings?.find((b) => b.id === id);

  const handleCopyId = async () => {
    if (booking?.id) {
      await Clipboard.setStringAsync(booking.id);
      Alert.alert("Copied", "Booking ID copied to clipboard");
    }
  };

  const handleMarkAsPickedUp = () => {
    if (!booking) return;

    updateStatusMutation.mutate(
      { id: booking.id, status: "Picked up" },
      {
        onSuccess: () => {
          Alert.alert("Success", "Booking status updated to Picked up");
        },
        onError: (error) => {
          Alert.alert("Error", error.message || "Failed to update booking status");
        },
      }
    );
  };

  return (
    <BookingDetailScreenView
      booking={booking || null}
      isLoading={isLoading}
      isUpdatingStatus={updateStatusMutation.isPending}
      onCopyId={handleCopyId}
      onMarkAsPickedUp={handleMarkAsPickedUp}
    />
  );
}


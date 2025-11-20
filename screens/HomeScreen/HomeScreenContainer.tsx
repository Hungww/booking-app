import { useState } from "react";
import { useRouter } from "expo-router";
import { useBookingList } from "@/hooks/booking/useBookingList";
import { HomeScreenView } from "./HomeScreenView";

export default function HomeScreenContainer() {
  const router = useRouter();
  const { data: bookings, isLoading, error, refetch, isRefetching } =
    useBookingList();
  const [refreshing, setRefreshing] = useState(false);

  const handleRefresh = async () => {
    setRefreshing(true);
    await refetch();
    setRefreshing(false);
  };

  const handleBookingPress = (id: string) => {
    router.push(`/booking/${id}`);
  };

  const handleAddBookingPress = () => {
    router.push("/add-booking");
  };

  return (
    <HomeScreenView
      bookings={bookings}
      isLoading={isLoading}
      error={error}
      refreshing={refreshing}
      isRefetching={isRefetching}
      onRefresh={handleRefresh}
      onBookingPress={handleBookingPress}
      onAddBookingPress={handleAddBookingPress}
    />
  );
}


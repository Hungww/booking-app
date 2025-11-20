import { useQuery } from "@tanstack/react-query";
import { getBookings, type BookingResponse } from "@/services/booking";
import { bookingQueryKeys } from "./queryKeys";

export function useBookingList() {
    return useQuery<BookingResponse[], Error>({
        queryKey: bookingQueryKeys.list(),
        queryFn: getBookings,
    });
}


import { useMutation, useQueryClient } from "@tanstack/react-query";
import {
    updateBookingStatus,
    type BookingResponse,
    type BookingStatus,
} from "@/services/booking";
import { bookingQueryKeys } from "./queryKeys";

export function useUpdateBookingStatus() {
    const queryClient = useQueryClient();

    return useMutation<BookingResponse, Error, { id: string; status: BookingStatus }>({
        mutationFn: ({ id, status }) => updateBookingStatus(id, status),
        onSuccess: (updatedBooking) => {
            // Invalidate and refetch booking list
            queryClient.invalidateQueries({
                queryKey: bookingQueryKeys.lists(),
            });

            // Update the specific booking in the cache
            queryClient.setQueryData<BookingResponse[]>(
                bookingQueryKeys.list(),
                (oldData) => {
                    if (!oldData) return [updatedBooking];
                    return oldData.map((booking) =>
                        booking.id === updatedBooking.id ? updatedBooking : booking
                    );
                }
            );
        },
    });
}


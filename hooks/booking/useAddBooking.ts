import { useMutation, useQueryClient } from "@tanstack/react-query";
import {
    addBooking,
    type BookingData,
    type BookingResponse,
} from "@/services/booking";
import { bookingQueryKeys } from "./queryKeys";

interface MutationContext {
    previousBookings: BookingResponse[] | undefined;
}

export function useAddBooking() {
    const queryClient = useQueryClient();

    return useMutation<
        BookingResponse,
        Error,
        BookingData,
        MutationContext
    >({
        mutationFn: addBooking,
        // Optimistically update the cache BEFORE the API call
        onMutate: async (newBookingData) => {
            // Cancel any outgoing refetches to avoid overwriting our optimistic update
            await queryClient.cancelQueries({
                queryKey: bookingQueryKeys.lists(),
            });

            // Snapshot the previous value for rollback
            const previousBookings =
                queryClient.getQueryData<BookingResponse[]>(
                    bookingQueryKeys.list()
                );

            // Optimistically update the cache with a temporary booking
            const optimisticBooking: BookingResponse = {
                id: `temp-${Date.now()}`,
                ...newBookingData,
                status: "Booked", // Default status when created
            };

            queryClient.setQueryData<BookingResponse[]>(
                bookingQueryKeys.list(),
                (oldData) => {
                    if (!oldData) return [optimisticBooking];
                    return [optimisticBooking, ...oldData];
                }
            );

            // Return context with the previous value for rollback
            return { previousBookings };
        },
        // If the mutation fails, rollback the optimistic update
        onError: (err, newBookingData, context) => {
            if (context?.previousBookings) {
                queryClient.setQueryData(
                    bookingQueryKeys.list(),
                    context.previousBookings
                );
            }
        },
        // On success, replace the optimistic booking with the real one from the server
        onSuccess: (newBooking) => {
            queryClient.setQueryData<BookingResponse[]>(
                bookingQueryKeys.list(),
                (oldData) => {
                    if (!oldData) return [newBooking];
                    // Remove the temporary booking and add the real one
                    const filtered = oldData.filter(
                        (booking) => !booking.id.startsWith("temp-")
                    );
                    return [newBooking, ...filtered];
                }
            );
        },
        // Always refetch after error or success to ensure consistency
        onSettled: () => {
            queryClient.invalidateQueries({
                queryKey: bookingQueryKeys.lists(),
            });
        },
    });
}


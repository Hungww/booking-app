export const bookingQueryKeys = {
    all: ["bookings"] as const,
    lists: () => [...bookingQueryKeys.all, "list"] as const,
    list: () => [...bookingQueryKeys.lists()] as const,
};


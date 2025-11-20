import { API_URL } from "@/config/env";

export interface BookingData {
    fullName: string;
    phoneNumber: string;
    pickupLocation: string;
    dropoffLocation: string;
    numberOfBags: number; // 1-5
}

export type BookingStatus = "Booked" | "Picked up";

export interface BookingResponse extends BookingData {
    id: string;
    status: BookingStatus;
}

/**
 * Service function to get all bookings
 */
export async function getBookings(): Promise<BookingResponse[]> {
    const response = await fetch(`${API_URL}/v1/bookings`);

    if (!response.ok) {
        throw new Error(`Failed to fetch bookings: ${response.statusText}`);
    }

    const bookings = await response.json();
    return bookings;
}

/**
 * Service function to add a new booking
 */
export async function addBooking(
    data: BookingData
): Promise<BookingResponse> {
    const response = await fetch(`${API_URL}/v1/bookings`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
    });

    if (!response.ok) {
        const error = await response.json().catch(() => ({
            message: response.statusText,
        }));
        throw new Error(error.message || `Failed to create booking: ${response.statusText}`);
    }

    const booking = await response.json();
    return booking;
}

/**
 * Service function to update booking status
 */
export async function updateBookingStatus(
    id: string,
    status: BookingStatus
): Promise<BookingResponse> {
    const response = await fetch(`${API_URL}/v1/bookings/${id}/status`, {
        method: "PATCH",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify({ status }),
    });

    if (!response.ok) {
        const error = await response.json().catch(() => ({
            message: response.statusText,
        }));
        throw new Error(
            error.message || `Failed to update booking status: ${response.statusText}`
        );
    }

    const booking = await response.json();
    return booking;
}


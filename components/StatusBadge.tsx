import { View, Text, StyleSheet } from "react-native";
import type { BookingStatus } from "@/services/booking";

interface StatusBadgeProps {
    status: BookingStatus;
}

export function StatusBadge({ status }: StatusBadgeProps) {
    return (
        <View
            style={[
                styles.statusBadge,
                status === "Booked" && styles.statusBadgeBooked,
                status === "Picked up" && styles.statusBadgePickedUp,
            ]}
        >
            <Text
                style={[
                    styles.statusText,
                    status === "Booked" && styles.statusTextBooked,
                    status === "Picked up" && styles.statusTextPickedUp,
                ]}
            >
                {status}
            </Text>
        </View>
    );
}

const styles = StyleSheet.create({
    statusBadge: {
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 12,
        alignSelf: "flex-start",
    },
    statusBadgeBooked: {
        backgroundColor: "#E3F2FD",
    },
    statusBadgePickedUp: {
        backgroundColor: "#E8F5E9",
    },
    statusText: {
        fontSize: 14,
        fontWeight: "600",
    },
    statusTextBooked: {
        color: "#1976D2",
    },
    statusTextPickedUp: {
        color: "#388E3C",
    },
});


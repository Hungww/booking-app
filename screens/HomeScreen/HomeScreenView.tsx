import {
    View,
    Text,
    TouchableOpacity,
    StyleSheet,
    FlatList,
    ActivityIndicator,
    RefreshControl,
} from "react-native";
import { IconSymbol } from "@/components/ui/icon-symbol";
import { StatusBadge } from "@/components/StatusBadge";
import type { BookingResponse } from "@/services/booking";

interface HomeScreenViewProps {
    bookings: BookingResponse[] | undefined;
    isLoading: boolean;
    error: Error | null;
    refreshing: boolean;
    isRefetching: boolean;
    onRefresh: () => void;
    onBookingPress: (id: string) => void;
    onAddBookingPress: () => void;
}

export function HomeScreenView({
    bookings,
    isLoading,
    error,
    refreshing,
    isRefetching,
    onRefresh,
    onBookingPress,
    onAddBookingPress,
}: HomeScreenViewProps) {
    const renderBookingItem = ({ item }: { item: BookingResponse }) => (
        <TouchableOpacity
            style={styles.bookingCard}
            onPress={() => onBookingPress(item.id)}
            activeOpacity={0.7}
        >
            <View style={styles.bookingHeader}>
                <View style={styles.headerTop}>
                    <Text style={styles.bookingName}>{item.fullName}</Text>
                    <StatusBadge status={item.status} />
                </View>
                <Text style={styles.bookingPhone}>{item.phoneNumber}</Text>
            </View>
            <View style={styles.bookingDetails}>
                <View style={styles.locationRow}>
                    <Text style={styles.locationLabel}>Pickup:</Text>
                    <Text style={styles.locationValue}>{item.pickupLocation}</Text>
                </View>
                <View style={styles.locationRow}>
                    <Text style={styles.locationLabel}>Dropoff:</Text>
                    <Text style={styles.locationValue}>{item.dropoffLocation}</Text>
                </View>
                <View style={styles.bagInfo}>
                    <Text style={styles.bagText}>{item.numberOfBags} bag(s)</Text>
                </View>
            </View>
        </TouchableOpacity>
    );

    const renderEmptyState = () => (
        <View style={styles.emptyState}>
            <Text style={styles.emptyStateText}>No bookings yet</Text>
            <Text style={styles.emptyStateSubtext}>
                Tap the + button to create your first booking
            </Text>
        </View>
    );

    return (
        <View style={styles.container}>
            {isLoading ? (
                <View style={styles.loadingContainer}>
                    <ActivityIndicator size="large" color="#007AFF" />
                </View>
            ) : error ? (
                <View style={styles.errorContainer}>
                    <Text style={styles.errorText}>
                        Error loading bookings: {error.message}
                    </Text>
                </View>
            ) : (
                <FlatList
                    data={bookings}
                    renderItem={renderBookingItem}
                    keyExtractor={(item) => item.id}
                    contentContainerStyle={
                        bookings?.length === 0 ? styles.emptyList : styles.list
                    }
                    ListEmptyComponent={renderEmptyState}
                    refreshControl={
                        <RefreshControl
                            refreshing={refreshing || isRefetching}
                            onRefresh={onRefresh}
                            tintColor="#007AFF"
                            colors={["#007AFF"]}
                        />
                    }
                    showsVerticalScrollIndicator={true}
                />
            )}

            <TouchableOpacity
                style={styles.fab}
                onPress={onAddBookingPress}
                activeOpacity={0.8}
            >
                <IconSymbol name="plus" size={24} color="#FFFFFF" />
            </TouchableOpacity>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#F5F5F5",
    },
    loadingContainer: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
    },
    errorContainer: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        padding: 20,
    },
    errorText: {
        color: "#FF0000",
        fontSize: 16,
        textAlign: "center",
    },
    list: {
        flexGrow: 1,
        padding: 16,
        paddingBottom: 100,
    },
    emptyList: {
        flex: 1,
        paddingBottom: 100,
    },
    bookingCard: {
        backgroundColor: "#FFFFFF",
        borderRadius: 12,
        padding: 16,
        marginBottom: 12,
        shadowColor: "#000",
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.1,
        shadowRadius: 3.84,
        elevation: 5,
    },
    bookingHeader: {
        marginBottom: 12,
        paddingBottom: 12,
        borderBottomWidth: 1,
        borderBottomColor: "#E5E5E5",
    },
    headerTop: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        marginBottom: 4,
    },
    bookingName: {
        fontSize: 18,
        fontWeight: "600",
        color: "#000000",
        flex: 1,
    },
    bookingPhone: {
        fontSize: 14,
        color: "#666666",
    },
    bookingDetails: {
        gap: 8,
    },
    locationRow: {
        flexDirection: "row",
        gap: 8,
    },
    locationLabel: {
        fontSize: 14,
        fontWeight: "600",
        color: "#666666",
        minWidth: 70,
    },
    locationValue: {
        fontSize: 14,
        color: "#000000",
        flex: 1,
    },
    bagInfo: {
        marginTop: 8,
        paddingTop: 8,
        borderTopWidth: 1,
        borderTopColor: "#E5E5E5",
    },
    bagText: {
        fontSize: 14,
        color: "#007AFF",
        fontWeight: "600",
    },
    emptyState: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        padding: 40,
    },
    emptyStateText: {
        fontSize: 20,
        fontWeight: "600",
        color: "#666666",
        marginBottom: 8,
    },
    emptyStateSubtext: {
        fontSize: 14,
        color: "#999999",
        textAlign: "center",
    },
    fab: {
        position: "absolute",
        right: 20,
        bottom: 20,
        width: 56,
        height: 56,
        borderRadius: 28,
        backgroundColor: "#007AFF",
        justifyContent: "center",
        alignItems: "center",
        elevation: 4,
        shadowColor: "#000",
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.25,
        shadowRadius: 3.84,
    },
});


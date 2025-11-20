import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  ActivityIndicator,
  TouchableOpacity,
} from "react-native";
import QRCode from "react-native-qrcode-svg";
import { IconSymbol } from "@/components/ui/icon-symbol";
import { StatusBadge } from "@/components/StatusBadge";
import type { BookingResponse } from "@/services/booking";

interface BookingDetailScreenViewProps {
  booking: BookingResponse | null;
  isLoading: boolean;
  isUpdatingStatus: boolean;
  onCopyId: () => void;
  onMarkAsPickedUp: () => void;
}

export function BookingDetailScreenView({
  booking,
  isLoading,
  isUpdatingStatus,
  onCopyId,
  onMarkAsPickedUp,
}: BookingDetailScreenViewProps) {
  if (isLoading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#007AFF" />
      </View>
    );
  }

  if (!booking) {
    return (
      <View style={styles.errorContainer}>
        <Text style={styles.errorText}>Booking not found</Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.card}>
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Customer Information</Text>
          <View style={styles.infoRow}>
            <Text style={styles.label}>Full Name</Text>
            <Text style={styles.value}>{booking.fullName}</Text>
          </View>
          <View style={styles.infoRow}>
            <Text style={styles.label}>Phone Number</Text>
            <Text style={styles.value}>{booking.phoneNumber}</Text>
          </View>
        </View>

        <View style={styles.divider} />

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Booking Information</Text>
          <View style={styles.infoRow}>
            <Text style={styles.label}>Booking ID</Text>
            <View style={styles.idContainer}>
              <Text style={[styles.value, styles.idValue]}>{booking.id}</Text>
              <TouchableOpacity
                style={styles.copyButton}
                onPress={onCopyId}
                activeOpacity={0.7}
              >
                <IconSymbol name="doc.on.doc" size={18} color="#007AFF" />
              </TouchableOpacity>
            </View>
          </View>
          <View style={styles.infoRow}>
            <Text style={styles.label}>Pickup Location</Text>
            <Text style={styles.value}>{booking.pickupLocation}</Text>
          </View>
          <View style={styles.infoRow}>
            <Text style={styles.label}>Dropoff Location</Text>
            <Text style={styles.value}>{booking.dropoffLocation}</Text>
          </View>
          <View style={styles.infoRow}>
            <Text style={styles.label}>Number of Bags</Text>
            <Text style={[styles.value, styles.bagValue]}>
              {booking.numberOfBags} bag{booking.numberOfBags !== 1 ? "s" : ""}
            </Text>
          </View>
          <View style={styles.infoRow}>
            <Text style={styles.label}>Status</Text>
            <View style={styles.statusContainer}>
              <StatusBadge status={booking.status} />
            </View>
          </View>
          {booking.status === "Booked" && (
            <TouchableOpacity
              style={[
                styles.pickupButton,
                isUpdatingStatus && styles.pickupButtonDisabled,
              ]}
              onPress={onMarkAsPickedUp}
              disabled={isUpdatingStatus}
            >
              {isUpdatingStatus ? (
                <ActivityIndicator color="#FFFFFF" />
              ) : (
                <Text style={styles.pickupButtonText}>Mark as Picked up</Text>
              )}
            </TouchableOpacity>
          )}
        </View>

        <View style={styles.divider} />

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>QR Code</Text>
          <View style={styles.qrContainer}>
            <QRCode
              value={JSON.stringify(booking)}
              size={200}
              color="#000000"
              backgroundColor="#FFFFFF"
            />
          </View>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F5F5F5",
  },
  content: {
    padding: 16,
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
  },
  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    padding: 20,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  section: {
    marginBottom: 8,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: "600",
    color: "#000000",
    marginBottom: 16,
  },
  infoRow: {
    marginBottom: 16,
  },
  label: {
    fontSize: 14,
    fontWeight: "600",
    color: "#666666",
    marginBottom: 4,
  },
  value: {
    fontSize: 16,
    color: "#000000",
  },
  bagValue: {
    color: "#007AFF",
    fontWeight: "600",
  },
  idValue: {
    fontFamily: "monospace",
    fontSize: 14,
    color: "#666666",
    flex: 1,
  },
  idContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  copyButton: {
    alignItems: "center",
    justifyContent: "center",
    padding: 8,
    borderRadius: 6,
    backgroundColor: "#F0F0F0",
  },
  divider: {
    height: 1,
    backgroundColor: "#E5E5E5",
    marginVertical: 20,
  },
  qrContainer: {
    alignItems: "center",
    justifyContent: "center",
    padding: 20,
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#E5E5E5",
  },
  statusContainer: {
    flexDirection: "row",
    alignItems: "center",
  },
  pickupButton: {
    backgroundColor: "#007AFF",
    borderRadius: 8,
    padding: 16,
    alignItems: "center",
    marginTop: 8,
  },
  pickupButtonDisabled: {
    opacity: 0.6,
  },
  pickupButtonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "600",
  },
});


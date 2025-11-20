import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  ActivityIndicator,
} from "react-native";
import type { BookingData } from "@/services/booking";

interface AddBookingScreenViewProps {
  formData: BookingData;
  isLoading: boolean;
  onFieldChange: (field: keyof BookingData, value: string | number) => void;
  onSubmit: () => void;
}

export function AddBookingScreenView({
  formData,
  isLoading,
  onFieldChange,
  onSubmit,
}: AddBookingScreenViewProps) {
  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.form}>
        <View style={styles.inputGroup}>
          <Text style={styles.label}>Full Name</Text>
          <TextInput
            style={styles.input}
            placeholder="Enter full name"
            value={formData.fullName}
            onChangeText={(text) => onFieldChange("fullName", text)}
          />
        </View>

        <View style={styles.inputGroup}>
          <Text style={styles.label}>Phone Number</Text>
          <TextInput
            style={styles.input}
            placeholder="Enter phone number"
            value={formData.phoneNumber}
            onChangeText={(text) => onFieldChange("phoneNumber", text)}
            keyboardType="phone-pad"
          />
        </View>

        <View style={styles.inputGroup}>
          <Text style={styles.label}>Pickup Location</Text>
          <TextInput
            style={styles.input}
            placeholder="Enter pickup location"
            value={formData.pickupLocation}
            onChangeText={(text) => onFieldChange("pickupLocation", text)}
          />
        </View>

        <View style={styles.inputGroup}>
          <Text style={styles.label}>Dropoff Location</Text>
          <TextInput
            style={styles.input}
            placeholder="Enter dropoff location"
            value={formData.dropoffLocation}
            onChangeText={(text) => onFieldChange("dropoffLocation", text)}
          />
        </View>

        <View style={styles.inputGroup}>
          <Text style={styles.label}>Number of Bags</Text>
          <View style={styles.bagSelector}>
            {[1, 2, 3, 4, 5].map((num) => (
              <TouchableOpacity
                key={num}
                style={[
                  styles.bagButton,
                  formData.numberOfBags === num && styles.bagButtonSelected,
                ]}
                onPress={() => onFieldChange("numberOfBags", num)}
              >
                <Text
                  style={[
                    styles.bagButtonText,
                    formData.numberOfBags === num &&
                    styles.bagButtonTextSelected,
                  ]}
                >
                  {num}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        <TouchableOpacity
          style={[
            styles.submitButton,
            isLoading && styles.submitButtonDisabled,
          ]}
          onPress={onSubmit}
          disabled={isLoading}
        >
          {isLoading ? (
            <ActivityIndicator color="#FFFFFF" />
          ) : (
            <Text style={styles.submitButtonText}>Generate QR</Text>
          )}
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },
  content: {
    padding: 20,
  },
  form: {
    gap: 20,
  },
  inputGroup: {
    gap: 8,
  },
  label: {
    fontSize: 16,
    fontWeight: "600",
    color: "#000000",
  },
  input: {
    borderWidth: 1,
    borderColor: "#CCCCCC",
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    backgroundColor: "#FFFFFF",
  },
  bagSelector: {
    flexDirection: "row",
    gap: 12,
  },
  bagButton: {
    flex: 1,
    borderWidth: 1,
    borderColor: "#CCCCCC",
    borderRadius: 8,
    padding: 16,
    alignItems: "center",
    backgroundColor: "#FFFFFF",
  },
  bagButtonSelected: {
    borderColor: "#007AFF",
    backgroundColor: "#007AFF",
  },
  bagButtonText: {
    fontSize: 18,
    fontWeight: "600",
    color: "#000000",
  },
  bagButtonTextSelected: {
    color: "#FFFFFF",
  },
  submitButton: {
    backgroundColor: "#007AFF",
    borderRadius: 8,
    padding: 16,
    alignItems: "center",
    marginTop: 8,
  },
  submitButtonDisabled: {
    opacity: 0.6,
  },
  submitButtonText: {
    color: "#FFFFFF",
    fontSize: 18,
    fontWeight: "600",
  },
});


# Booking App (Mobile)

A React Native mobile application built with Expo for managing bookings. The app allows users to create bookings, view booking lists, and update booking statuses.

## Setup

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn
- Expo CLI (`npm install -g expo-cli`)
- iOS Simulator (for Mac) or Android Studio (for Android development)

### Installation

1. Navigate to the project directory:
```bash
cd booking-app
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file in the root directory:
```env
EXPO_PUBLIC_API_URL=http://localhost:3000
```

**Note:** For physical devices, use your computer's IP address instead of `localhost`:
```env
EXPO_PUBLIC_API_URL=http://192.168.1.100:3000
```

4. Start the development server:
```bash
npm start
```

5. Run on your preferred platform:
   - Press `i` for iOS Simulator
   - Press `a` for Android Emulator
   - Scan QR code with Expo Go app on your physical device

## Commands

- `npm start` - Start the Expo development server
- `npm run android` - Start and open on Android device/emulator
- `npm run ios` - Start and open on iOS simulator
- `npm run web` - Start and open in web browser
- `npm run lint` - Run ESLint to check code quality, prettier is already integrated.
- `npm run reset-project` - Reset the project to default state

## Architecture

### Container/View Pattern

The app follows a separation of concerns pattern:
- **Container Components**: Handle logic, state management, and API calls
- **View Components**: Handle UI rendering and user interactions

### State Management

- **React Query** (`@tanstack/react-query`) is used for:
  - Server state management
  - Caching and synchronization
  - Optimistic updates
  - Automatic refetching

### API Integration

- All API calls are centralized in the `services/` directory
- React Query hooks wrap service functions for easy data fetching
- Environment variables configure the API URL

### Navigation

- **Expo Router** provides file-based routing
- Stack navigation for main app flow
- Dynamic routes for booking details (`/booking/[id]`)

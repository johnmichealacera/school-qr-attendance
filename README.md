# QR Attendance Tracker

A React Native mobile app for QR-based student attendance tracking at school gates.

## Features

- 📱 QR code scanning using device camera
- 🎯 Real-time attendance tracking
- 🔄 Duplicate entry prevention
- 📊 Recent activity display
- ☁️ Firebase Firestore backend
- 🎨 Clean, minimal UI
- 📅 Date and time display
- 📱 **Offline mode** - Works without internet connection
- 🔄 **Auto-sync** - Syncs offline data when connection is restored
- ⚡ **Fast scanning** - Instant QR code recognition

## Tech Stack

- **Frontend**: React Native (Expo)
- **QR Scanning**: `expo-barcode-scanner`
- **Backend**: Firebase Firestore
- **Storage**: AsyncStorage (for offline capability)
- **State Management**: React Hooks

## Prerequisites

- Node.js (v18 or higher)
- npm or yarn
- Expo CLI
- Firebase project
- Android device or emulator

## Quick Setup

### 1. Clone and Install Dependencies

```bash
cd bgfc-qr-attendance
npm install
```

### 2. Firebase Configuration

1. **Create Firebase Project**:
   - Go to [Firebase Console](https://console.firebase.google.com/)
   - Click "Create a project" or select existing project
   - Follow the setup wizard

2. **Enable Firestore Database**:
   - In Firebase Console, go to "Firestore Database"
   - Click "Create database"
   - Choose "Start in test mode" (for development)
   - Select a location close to your users

3. **Get Firebase Configuration**:
   - Go to Project Settings > General
   - Scroll down to "Your apps" section
   - Click "Add app" > Web app
   - Register app with a nickname (e.g., "QR Attendance Web")
   - Copy the configuration object

4. **Update Configuration**:
   - Open `firebase.js`
   - Replace the placeholder values with your actual Firebase config:

```javascript
const firebaseConfig = {
  apiKey: "your-actual-api-key",
  authDomain: "your-project-id.firebaseapp.com",
  projectId: "your-project-id",
  storageBucket: "your-project-id.appspot.com",
  messagingSenderId: "your-messaging-sender-id",
  appId: "your-app-id"
};
```

### 3. Firestore Database Structure

Create the following collections in your Firestore database:

#### Students Collection
```
Collection: students
Document ID: S20250123 (student ID)
Fields:
  - name: "John Doe"
  - grade: "10th Grade"
  - section: "A"
  - created_at: timestamp
```

#### Attendance Collection
```
Collection: attendance
Document ID: auto-generated
Fields:
  - student_id: "S20250123"
  - student_name: "John Doe"
  - timestamp: serverTimestamp()
  - date: "2025-01-23"
  - status: "present"
  - created_at: serverTimestamp()
```

### 4. Set Up Test Data (Optional)

Run the test data setup script to populate your database with sample students:

```bash
# First, update the Firebase config in scripts/setupTestData.js
# Then run:
node scripts/setupTestData.js
```

### 5. Run the App

```bash
# Start the development server
npm start

# Run on Android
npm run android

# Run on iOS (requires macOS)
npm run ios
```

## Usage

1. **Open the app** - Shows camera scanner interface
2. **Scan QR Code** - Position student QR code within the frame
3. **Automatic Processing** - App checks if student exists and marks attendance
4. **Confirmation** - Success/error message displayed
5. **Recent Activity** - View last 5 scans at the bottom
6. **Offline Mode** - App works without internet, syncs when connection restored

## QR Code Format

QR codes should contain student IDs in the format: `S20250123`
- Must start with 'S'
- Followed by 8 digits (YYYYMMDD format recommended)
- Example: `S20250123` for student born on 2025-01-23

## Offline Functionality

The app includes robust offline capabilities:

- **Offline Storage**: Attendance records are saved locally when no internet connection
- **Auto-sync**: Data automatically syncs when connection is restored
- **Manual Sync**: Users can manually sync offline data using the "Sync" button
- **Offline Indicator**: Clear visual indicators show when data is saved offline
- **Conflict Resolution**: Prevents duplicate entries when syncing

### Offline Features:
- 📱 **Local Storage**: Uses AsyncStorage for offline data persistence
- 🔄 **Background Sync**: Automatically syncs when connection is restored
- ⚠️ **Offline Alerts**: Clear notifications when data is saved offline
- 📊 **Sync Status**: Shows number of offline records waiting to sync

## App Flow

1. **Camera Permission** - App requests camera access on first launch
2. **QR Scanning** - Real-time QR code detection
3. **Student Validation** - Checks if student exists in database
4. **Attendance Check** - Prevents duplicate entries for same day
5. **Data Storage** - Saves attendance record to Firestore (or offline storage)
6. **User Feedback** - Shows success/error messages
7. **Activity Log** - Displays recent scans
8. **Offline Sync** - Automatically syncs offline data when possible

## Error Handling

- **Invalid QR Code**: Shows "Invalid QR Code" message
- **Student Not Found**: Shows "Student not found" message
- **Already Present**: Shows "Already present today" message
- **Network Error**: Shows "Failed to process" message and saves offline
- **Offline Mode**: Clear indication when data is saved offline

## Development

### Project Structure

```
bgfc-qr-attendance/
├── components/
│   ├── QRScanner.js          # QR code scanning component
│   └── StatusBar.js          # Date/time display component
├── services/
│   ├── attendanceService.js  # Firebase operations
│   └── offlineStorage.js     # Offline storage management
├── config/
│   └── constants.js          # App constants and configuration
├── scripts/
│   └── setupTestData.js      # Test data setup script
├── firebase.js              # Firebase configuration
├── App.js                   # Main app component
└── README.md               # This file
```

### Key Components

- **QRScanner**: Handles camera permissions, QR code scanning, and offline functionality
- **StatusBar**: Displays current date and time
- **attendanceService**: Manages Firebase operations and offline sync
- **offlineStorage**: Handles local storage for offline functionality
- **App**: Main component orchestrating the app flow

## Testing

### Test QR Codes

You can generate test QR codes using online QR generators:

1. **Valid Student IDs**:
   - `S20250101` - John Doe
   - `S20250102` - Jane Smith
   - `S20250103` - Mike Johnson
   - `S20250104` - Sarah Wilson
   - `S20250105` - David Brown

2. **Invalid QR Codes**:
   - `INVALID123` - Should show "Invalid QR Code"
   - `S123` - Should show "Invalid QR Code"
   - Empty QR codes

### Testing Offline Mode

1. **Enable Airplane Mode** on your device
2. **Scan a QR code** - Should save offline
3. **Check offline indicator** - Should show "1 record(s) saved offline"
4. **Disable Airplane Mode** - Should auto-sync
5. **Verify sync** - Check Firebase console for synced records

## Future Enhancements

- [ ] Export attendance as CSV
- [ ] Web dashboard for viewing logs
- [ ] Encrypted QR codes
- [ ] Admin login system
- [ ] Push notifications
- [ ] Multiple school support
- [ ] Attendance reports
- [ ] Student photos
- [ ] Bulk import students

## Troubleshooting

### Common Issues

1. **Camera not working**
   - Check camera permissions in device settings
   - Restart the app
   - Ensure camera is not being used by another app

2. **Firebase connection issues**
   - Verify Firebase configuration in `firebase.js`
   - Check internet connection
   - Ensure Firestore rules allow read/write
   - Check Firebase project is active

3. **QR code not scanning**
   - Ensure QR code is well-lit
   - Hold device steady
   - Check QR code format (must start with 'S')
   - Clean camera lens

4. **Offline sync issues**
   - Check internet connection
   - Restart the app
   - Clear app data if needed
   - Check Firebase project status

### Debug Mode

Enable debug logging by checking console output:
```bash
# View logs
expo logs

# Or use React Native Debugger
npx react-native log-android  # for Android
npx react-native log-ios      # for iOS
```

### Firestore Rules

For development, use these Firestore rules:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /{document=**} {
      allow read, write: if true;  // WARNING: Only for development
    }
  }
}
```

For production, implement proper authentication and security rules.

## License

This project is licensed under the MIT License.

## Support

For issues and questions:
1. Check the troubleshooting section
2. Review Firebase documentation
3. Check Expo documentation
4. Create an issue in the repository

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

---

**Note**: This is an MVP (Minimum Viable Product) designed for quick deployment and testing. For production use, consider implementing additional security measures, user authentication, and data validation.

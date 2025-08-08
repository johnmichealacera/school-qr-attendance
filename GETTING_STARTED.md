# Quick Start Guide

## 🚀 Get Up and Running in 5 Minutes

### 1. Prerequisites
- Node.js (v18+)
- npm or yarn
- Expo CLI (`npm install -g @expo/cli`)
- Android device/emulator or iOS device

### 2. Setup Firebase (2 minutes)

1. **Create Firebase Project**:
   - Go to [Firebase Console](https://console.firebase.google.com/)
   - Click "Create a project"
   - Name it "qr-attendance-tracker"
   - Follow the setup wizard

2. **Enable Firestore**:
   - In Firebase Console, go to "Firestore Database"
   - Click "Create database"
   - Choose "Start in test mode"
   - Select a location (choose closest to you)

3. **Get Configuration**:
   - Go to Project Settings > General
   - Scroll to "Your apps" section
   - Click "Add app" > Web app
   - Name it "QR Attendance Web"
   - Copy the config object

4. **Update Configuration**:
   - Open `firebase.js`
   - Replace placeholder values with your actual config

### 3. Install and Run (1 minute)

```bash
# Install dependencies
npm install

# Start the app
npm start
```

### 4. Test the App (2 minutes)

1. **Scan QR Codes**:
   - Use any QR code generator online
   - Generate QR codes with these values:
     - `S20250101`
     - `S20250102`
     - `S20250103`

2. **Test Offline Mode**:
   - Enable airplane mode
   - Scan a QR code
   - Check offline indicator
   - Disable airplane mode
   - Verify sync

### 5. Add Test Data (Optional)

```bash
# Add sample students to database
npm run setup-test-data
```

## 🎯 Key Features

- ✅ **QR Code Scanning** - Instant student ID recognition
- ✅ **Offline Mode** - Works without internet
- ✅ **Auto-sync** - Syncs when connection restored
- ✅ **Duplicate Prevention** - No double entries
- ✅ **Clean UI** - Simple, intuitive interface
- ✅ **Real-time Feedback** - Clear success/error messages

## 🔧 Troubleshooting

### Common Issues:

1. **Camera not working**
   - Check device permissions
   - Restart the app

2. **Firebase errors**
   - Verify configuration in `firebase.js`
   - Check internet connection
   - Ensure Firestore is enabled

3. **QR not scanning**
   - Ensure good lighting
   - Hold device steady
   - Check QR format (must start with 'S')

## 📱 App Flow

1. **Open app** → Camera scanner appears
2. **Scan QR** → Student ID detected
3. **Validate** → Check if student exists
4. **Mark attendance** → Save to database
5. **Show confirmation** → Success/error message
6. **Recent activity** → View last 5 scans

## 🎨 UI Features

- **Header**: App title and offline indicator
- **Scanner**: Full-screen camera with scan frame
- **Status Bar**: Current date and time
- **Recent Activity**: Last 5 scans with timestamps
- **Offline Indicator**: Shows when data is saved offline

## 🔄 Offline Capabilities

- **Local Storage**: Uses AsyncStorage for offline data
- **Auto-sync**: Automatically syncs when online
- **Manual Sync**: "Sync Now" button for manual sync
- **Conflict Resolution**: Prevents duplicate entries
- **Visual Indicators**: Clear offline status display

## 📊 Data Structure

### Students Collection
```
Document ID: S20250123
Fields:
  - name: "John Doe"
  - grade: "10th Grade"
  - section: "A"
  - created_at: timestamp
```

### Attendance Collection
```
Document ID: auto-generated
Fields:
  - student_id: "S20250123"
  - student_name: "John Doe"
  - timestamp: serverTimestamp()
  - date: "2025-01-23"
  - status: "present"
  - created_at: serverTimestamp()
```

## 🚀 Next Steps

1. **Customize**: Update app name, colors, and branding
2. **Add Students**: Import your student database
3. **Test Thoroughly**: Test with real QR codes
4. **Deploy**: Build for production
5. **Monitor**: Check Firebase console for usage

## 📞 Support

- Check the main README.md for detailed documentation
- Review Firebase documentation
- Check Expo documentation
- Create an issue in the repository

---

**Happy Scanning! 🎉**

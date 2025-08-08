# Building Production APK for QR Attendance Tracker

This guide will help you create a production-ready APK file that's safe to install on your Android phone.

## 🎯 Prerequisites

1. **Expo Account**: Sign up at [expo.dev](https://expo.dev)
2. **EAS CLI**: Already installed globally
3. **Firebase Configuration**: Must be completed
4. **App Icons**: Already present in assets folder

## 🚀 Step-by-Step Build Process

### 1. Update App Configuration

First, update the app configuration for production:

```bash
# Open app.json and update these fields:
# - Change "name" to "QR Attendance Tracker"
# - Update "package" to your unique identifier (e.g., "com.yourcompany.qrattendance")
# - Set "versionCode" to 1
```

### 2. Login to Expo

```bash
# Login to your Expo account
eas login
```

### 3. Configure EAS Build

```bash
# Initialize EAS build configuration
eas build:configure
```

### 4. Update Firebase Configuration

**IMPORTANT**: Before building, ensure your Firebase configuration is production-ready:

1. Open `firebase.js`
2. Replace placeholder values with your actual Firebase config
3. Test the configuration with `npm run test-setup`

### 5. Build Production APK

```bash
# Build production APK
npm run build:android

# Or use EAS CLI directly
eas build --platform android --profile production
```

### 6. Alternative: Build Preview APK (Faster)

If you want to test quickly first:

```bash
# Build preview APK (faster, good for testing)
npm run build:android-preview

# Or use EAS CLI directly
eas build --platform android --profile preview
```

## 📱 Installing the APK

### Method 1: Direct Download

1. **Wait for Build**: EAS will build your APK in the cloud (5-15 minutes)
2. **Download**: You'll receive a download link via email or in the terminal
3. **Install**: Transfer APK to your phone and install

### Method 2: Expo Go (Development)

For testing before building APK:

```bash
# Start development server
npm start

# Scan QR code with Expo Go app
```

## 🔒 Security Considerations

### 1. Firebase Security Rules

Update your Firestore rules for production:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Students collection - read-only for app
    match /students/{studentId} {
      allow read: if true;
      allow write: if false; // Only allow admin writes
    }
    
    // Attendance collection - allow writes from app
    match /attendance/{attendanceId} {
      allow read, write: if true; // For MVP, allow all access
    }
  }
}
```

### 2. App Permissions

The app requests these permissions:
- **CAMERA**: Required for QR code scanning
- **INTERNET**: Required for Firebase connectivity
- **ACCESS_NETWORK_STATE**: Required for offline detection

### 3. Data Privacy

- Student data is stored in Firebase Firestore
- Offline data is stored locally on device
- No personal data is shared with third parties

## 🛠️ Troubleshooting

### Common Issues:

1. **Build Fails**
   - Check Firebase configuration
   - Ensure all dependencies are installed
   - Verify app.json configuration

2. **APK Won't Install**
   - Enable "Install from Unknown Sources" in Android settings
   - Check APK file integrity
   - Ensure sufficient storage space

3. **App Crashes**
   - Check Firebase configuration
   - Verify internet connection
   - Test with Expo Go first

### Build Errors:

```bash
# If build fails, check logs
eas build:list

# View specific build logs
eas build:view [BUILD_ID]
```

## 📊 Production Checklist

Before releasing to production:

- [ ] Firebase configuration updated
- [ ] App icons and splash screen set
- [ ] App name and version configured
- [ ] Permissions properly configured
- [ ] Tested with real QR codes
- [ ] Offline functionality tested
- [ ] Error handling verified
- [ ] Security rules configured

## 🔄 Updating the App

To update the app:

1. **Increment Version**:
   ```json
   {
     "version": "1.0.1",
     "android": {
       "versionCode": 2
     }
   }
   ```

2. **Rebuild APK**:
   ```bash
   npm run build:android
   ```

3. **Distribute**: Share the new APK file

## 📞 Support

If you encounter issues:

1. Check [EAS Build Documentation](https://docs.expo.dev/build/introduction/)
2. Review [Expo Documentation](https://docs.expo.dev/)
3. Check Firebase console for errors
4. Test with Expo Go first

## 🎉 Success!

Once your APK is built and installed:

1. **Test QR Scanning**: Use test QR codes
2. **Test Offline Mode**: Enable airplane mode
3. **Verify Sync**: Check Firebase console
4. **Monitor Usage**: Track attendance records

---

**Your QR Attendance Tracker is now ready for production use! 🚀**

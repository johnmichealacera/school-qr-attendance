# 🚀 Quick APK Build Guide

## **5-Minute Production APK Setup**

### Step 1: Update Firebase Configuration ⚠️ CRITICAL

1. **Open `firebase.js`**
2. **Replace placeholder values** with your actual Firebase config:

```javascript
const firebaseConfig = {
  apiKey: "your-actual-api-key-here",
  authDomain: "your-project-id.firebaseapp.com",
  projectId: "your-project-id",
  storageBucket: "your-project-id.appspot.com",
  messagingSenderId: "your-messaging-sender-id",
  appId: "your-app-id"
};
```

### Step 2: Update App Package Name

1. **Open `app.json`**
2. **Change the package name** to something unique:

```json
{
  "android": {
    "package": "com.yourschool.qrattendance"
  }
}
```

**Examples:**
- `com.myschool.qrattendance`
- `com.yourname.qrattendance`
- `com.bgfc.qrattendance`

### Step 3: Login to Expo

```bash
eas login
```

### Step 4: Configure EAS Build

```bash
eas build:configure
```

### Step 5: Build Production APK

```bash
# Build production APK (recommended)
npm run build:android

# OR build preview APK (faster, for testing)
npm run build:android-preview
```

### Step 6: Download and Install

1. **Wait for build** (5-15 minutes)
2. **Download APK** from the link provided
3. **Transfer to phone** and install
4. **Enable "Install from Unknown Sources"** if needed

## 🔒 Security & Safety

### ✅ **Safe for Production Use**

- **No malicious code** - Only uses standard React Native/Expo libraries
- **Camera permission** - Required for QR scanning (standard for QR apps)
- **Internet permission** - Required for Firebase connectivity
- **Local storage** - Only stores attendance data locally when offline
- **No tracking** - Doesn't collect personal data beyond attendance records

### 📱 **App Permissions Explained**

- **CAMERA**: Scans QR codes on student IDs
- **INTERNET**: Connects to Firebase for data sync
- **ACCESS_NETWORK_STATE**: Detects when offline for local storage

## 🎯 **Quick Test Before Building**

```bash
# Test Firebase connection
npm run test-setup

# Test with Expo Go (recommended)
npm start
# Then scan QR code with Expo Go app
```

## 🚨 **Common Issues & Solutions**

### Build Fails
```bash
# Check if Firebase is configured
npm run test-setup

# Verify EAS CLI is installed
eas --version
```

### APK Won't Install
- Enable "Install from Unknown Sources" in Android settings
- Check if APK file is corrupted (re-download)
- Ensure sufficient storage space

### App Crashes
- Check Firebase configuration
- Test with Expo Go first
- Verify internet connection

## 📞 **Need Help?**

1. **Check logs**: `eas build:list`
2. **View build details**: `eas build:view [BUILD_ID]`
3. **Test locally**: Use Expo Go app
4. **Review docs**: Check `BUILD_APK.md` for detailed instructions

## 🎉 **Success Checklist**

- [ ] Firebase configuration updated
- [ ] Package name changed to unique identifier
- [ ] EAS CLI installed and logged in
- [ ] Build completed successfully
- [ ] APK downloaded and installed
- [ ] QR scanning tested
- [ ] Offline mode tested
- [ ] Data sync verified

---

**Your QR Attendance Tracker APK is ready for production use! 🚀**

# 🔒 Security Guide - Firebase Configuration

## ⚠️ **CRITICAL: Never Commit Firebase Credentials to GitHub!**

Your Firebase configuration contains sensitive information that could allow others to access your database. Here's how to handle it securely.

## 🛡️ **Secure Configuration Methods**

### **Method 1: Environment Variables (Recommended for Production)**

1. **Create `.env` file** (already in .gitignore):
```bash
# .env
EXPO_PUBLIC_FIREBASE_API_KEY=your-actual-api-key
EXPO_PUBLIC_FIREBASE_AUTH_DOMAIN=your-project-id.firebaseapp.com
EXPO_PUBLIC_FIREBASE_PROJECT_ID=your-project-id
EXPO_PUBLIC_FIREBASE_STORAGE_BUCKET=your-project-id.appspot.com
EXPO_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your-messaging-sender-id
EXPO_PUBLIC_FIREBASE_APP_ID=your-app-id
```

2. **Install dotenv** (if needed):
```bash
npm install dotenv
```

### **Method 2: Local Config File (Recommended for Development)**

1. **Copy the template**:
```bash
cp firebase.config.local.js.example firebase.config.local.js
```

2. **Update with your credentials**:
```javascript
// firebase.config.local.js
const firebaseConfig = {
  apiKey: "your-actual-api-key-here",
  authDomain: "your-project-id.firebaseapp.com",
  projectId: "your-project-id",
  storageBucket: "your-project-id.appspot.com",
  messagingSenderId: "your-messaging-sender-id",
  appId: "your-app-id"
};

export default firebaseConfig;
```

3. **This file is already in .gitignore** and won't be pushed to GitHub.

### **Method 3: Direct Config (For Demo/Testing Only)**

Only use this for testing with demo data. Never use real credentials here.

## 🚨 **What NOT to Do**

### ❌ **Never Do This:**
```javascript
// DON'T: Hardcode credentials in firebase.js
const firebaseConfig = {
  apiKey: "AIzaSyC-your-actual-key-here", // ❌ EXPOSED!
  authDomain: "your-project.firebaseapp.com", // ❌ EXPOSED!
  projectId: "your-project", // ❌ EXPOSED!
  // ... other credentials
};
```

### ❌ **Don't Commit These Files:**
- `firebase.config.local.js` (contains real credentials)
- `.env` (contains environment variables)
- Any file with actual API keys

## ✅ **What TO Do**

### ✅ **Safe for GitHub:**
- `firebase.js` (uses environment variables or local config)
- `firebase.config.local.js.example` (template only)
- `.gitignore` (excludes sensitive files)
- `SECURITY_GUIDE.md` (this guide)

### ✅ **Proper Workflow:**

1. **For Development**:
   ```bash
   # Copy template
   cp firebase.config.local.js.example firebase.config.local.js
   
   # Edit with your credentials
   nano firebase.config.local.js
   
   # Test locally
   npm start
   ```

2. **For Production**:
   ```bash
   # Set environment variables
   export EXPO_PUBLIC_FIREBASE_API_KEY="your-key"
   export EXPO_PUBLIC_FIREBASE_PROJECT_ID="your-project"
   # ... other variables
   
   # Build APK
   npm run build:android
   ```

3. **For GitHub**:
   ```bash
   # Only commit safe files
   git add .
   git commit -m "Add QR attendance app (no sensitive data)"
   git push origin main
   ```

## 🔐 **Firebase Security Rules**

### **Development Rules** (for testing):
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

### **Production Rules** (recommended):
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

## 📋 **Security Checklist**

Before pushing to GitHub:

- [ ] ✅ No hardcoded credentials in `firebase.js`
- [ ] ✅ `firebase.config.local.js` is in `.gitignore`
- [ ] ✅ `.env` file is in `.gitignore`
- [ ] ✅ Only template files are committed
- [ ] ✅ Firebase security rules are configured
- [ ] ✅ App permissions are minimal and necessary

## 🚀 **Quick Setup Commands**

```bash
# 1. Copy local config template
cp firebase.config.local.js.example firebase.config.local.js

# 2. Edit with your credentials
nano firebase.config.local.js

# 3. Test configuration
npm run test-setup

# 4. Start development
npm start

# 5. Commit safely (only safe files)
git add .
git commit -m "Add QR attendance app (secure configuration)"
git push origin main
```

## 🔍 **Verification**

### **Check What Will Be Committed:**
```bash
# See what files will be committed
git status

# Should NOT show:
# - firebase.config.local.js
# - .env
# - Any files with actual credentials
```

### **Test Configuration:**
```bash
# Test Firebase connection
npm run test-setup

# Should show: "Firebase configuration appears to be set up"
```

## 📞 **Need Help?**

1. **Check .gitignore**: Ensure sensitive files are excluded
2. **Review firebase.js**: Should use environment variables or local config
3. **Test locally**: Use `npm start` to test configuration
4. **Check commits**: Review what's being pushed to GitHub

---

**Remember: Security first! Never commit sensitive credentials to version control.** 🔒

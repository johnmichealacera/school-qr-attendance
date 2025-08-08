#!/usr/bin/env node

// Production setup script for QR Attendance Tracker
// This script helps configure the app for production APK building

const fs = require('fs');
const path = require('path');

console.log('🚀 Setting up QR Attendance Tracker for Production...\n');

// Check if firebase.js has been configured
const firebasePath = path.join(__dirname, '..', 'firebase.js');
const firebaseContent = fs.readFileSync(firebasePath, 'utf8');

if (firebaseContent.includes('your-api-key')) {
  console.log('⚠️  WARNING: Firebase configuration not updated!');
  console.log('   Please update firebase.js with your actual Firebase config before building.\n');
} else {
  console.log('✅ Firebase configuration appears to be set up');
}

// Check app.json configuration
const appJsonPath = path.join(__dirname, '..', 'app.json');
const appJson = JSON.parse(fs.readFileSync(appJsonPath, 'utf8'));

console.log('📱 App Configuration:');
console.log(`   Name: ${appJson.expo.name}`);
console.log(`   Version: ${appJson.expo.version}`);
console.log(`   Package: ${appJson.expo.android?.package || 'Not set'}`);

if (appJson.expo.android?.package === 'com.yourcompany.qrattendance') {
  console.log('⚠️  WARNING: Please update the package name in app.json');
  console.log('   Change "com.yourcompany.qrattendance" to your unique identifier');
  console.log('   Example: "com.yourschool.qrattendance" or "com.yourname.qrattendance"\n');
}

// Check if EAS CLI is installed
const { execSync } = require('child_process');
try {
  execSync('eas --version', { stdio: 'pipe' });
  console.log('✅ EAS CLI is installed');
} catch (error) {
  console.log('⚠️  EAS CLI not found. Installing...');
  try {
    execSync('npm install -g eas-cli', { stdio: 'inherit' });
    console.log('✅ EAS CLI installed successfully');
  } catch (installError) {
    console.log('❌ Failed to install EAS CLI. Please install manually:');
    console.log('   npm install -g eas-cli');
  }
}

console.log('\n📋 Next Steps:');
console.log('1. Update firebase.js with your actual Firebase configuration');
console.log('2. Update app.json with your unique package name');
console.log('3. Run: eas login (to login to your Expo account)');
console.log('4. Run: eas build:configure (to configure EAS build)');
console.log('5. Run: npm run build:android (to build production APK)');

console.log('\n🔒 Security Notes:');
console.log('- The app requests camera and internet permissions');
console.log('- Student data is stored in Firebase Firestore');
console.log('- Offline data is stored locally on device');
console.log('- No personal data is shared with third parties');

console.log('\n📞 Support:');
console.log('- Check BUILD_APK.md for detailed instructions');
console.log('- Review README.md for app documentation');
console.log('- Test with Expo Go before building APK');

console.log('\n🎉 Setup complete! Ready to build your production APK!');

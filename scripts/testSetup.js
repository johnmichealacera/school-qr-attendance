// Test setup script for QR Attendance Tracker
// Run this script to verify your Firebase configuration and test connectivity

const { initializeApp } = require('firebase/app');
const { getFirestore, collection, getDocs } = require('firebase/firestore');

// Replace with your Firebase config (same as in firebase.js)
const firebaseConfig = {
  apiKey: "your-api-key",
  authDomain: "your-project-id.firebaseapp.com",
  projectId: "your-project-id",
  storageBucket: "your-project-id.appspot.com",
  messagingSenderId: "your-messaging-sender-id",
  appId: "your-app-id"
};

async function testSetup() {
  console.log('🔍 Testing QR Attendance Tracker Setup...\n');
  
  try {
    // Test Firebase connection
    console.log('1. Testing Firebase connection...');
    const app = initializeApp(firebaseConfig);
    const db = getFirestore(app);
    console.log('✅ Firebase initialized successfully');
    
    // Test Firestore connection
    console.log('\n2. Testing Firestore connection...');
    const studentsRef = collection(db, 'students');
    const studentsSnapshot = await getDocs(studentsRef);
    const studentCount = studentsSnapshot.size;
    console.log(`✅ Firestore connected successfully`);
    console.log(`📊 Found ${studentCount} students in database`);
    
    if (studentCount === 0) {
      console.log('\n⚠️  No students found in database.');
      console.log('   Run "node scripts/setupTestData.js" to add sample students.');
    } else {
      console.log('\n📋 Sample students found:');
      studentsSnapshot.forEach((doc) => {
        const student = doc.data();
        console.log(`   - ${doc.id}: ${student.name || 'Unknown'} (${student.grade || 'N/A'})`);
      });
    }
    
    // Test attendance collection
    console.log('\n3. Testing attendance collection...');
    const attendanceRef = collection(db, 'attendance');
    const attendanceSnapshot = await getDocs(attendanceRef);
    const attendanceCount = attendanceSnapshot.size;
    console.log(`✅ Attendance collection accessible`);
    console.log(`📊 Found ${attendanceCount} attendance records`);
    
    // Generate test QR codes
    console.log('\n4. Generating test QR codes...');
    const testQRs = [
      'S20250101',
      'S20250102', 
      'S20250103',
      'S20250104',
      'S20250105'
    ];
    
    console.log('📱 Test QR codes (use any QR code generator):');
    testQRs.forEach(qr => {
      console.log(`   - ${qr}`);
    });
    
    // Setup instructions
    console.log('\n🎉 Setup test completed successfully!');
    console.log('\n📝 Next steps:');
    console.log('1. Update firebase.js with your actual Firebase config');
    console.log('2. Run "npm start" to start the development server');
    console.log('3. Test QR scanning with the generated QR codes');
    console.log('4. Test offline mode by enabling airplane mode');
    
  } catch (error) {
    console.error('\n❌ Setup test failed:', error.message);
    console.log('\n🔧 Troubleshooting:');
    console.log('1. Check your Firebase configuration in firebase.js');
    console.log('2. Ensure your Firebase project is active');
    console.log('3. Verify Firestore database is created');
    console.log('4. Check internet connection');
    console.log('5. Ensure Firestore rules allow read access');
  }
}

// Run the test
testSetup();

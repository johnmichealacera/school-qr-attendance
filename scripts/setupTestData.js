// Test data setup script for Firebase Firestore
// Run this script to populate your database with sample students

const { initializeApp } = require('firebase/app');
const { getFirestore, doc, setDoc } = require('firebase/firestore');

// Replace with your Firebase config
const firebaseConfig = {
  apiKey: "your-api-key",
  authDomain: "your-project-id.firebaseapp.com",
  projectId: "your-project-id",
  storageBucket: "your-project-id.appspot.com",
  messagingSenderId: "your-messaging-sender-id",
  appId: "your-app-id"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

// Sample student data
const sampleStudents = [
  {
    id: 'S20250101',
    name: 'John Doe',
    grade: '10th Grade',
    section: 'A',
    created_at: new Date()
  },
  {
    id: 'S20250102',
    name: 'Jane Smith',
    grade: '10th Grade',
    section: 'A',
    created_at: new Date()
  },
  {
    id: 'S20250103',
    name: 'Mike Johnson',
    grade: '11th Grade',
    section: 'B',
    created_at: new Date()
  },
  {
    id: 'S20250104',
    name: 'Sarah Wilson',
    grade: '11th Grade',
    section: 'B',
    created_at: new Date()
  },
  {
    id: 'S20250105',
    name: 'David Brown',
    grade: '12th Grade',
    section: 'C',
    created_at: new Date()
  }
];

async function setupTestData() {
  try {
    console.log('Setting up test data...');
    
    for (const student of sampleStudents) {
      const studentRef = doc(db, 'students', student.id);
      await setDoc(studentRef, {
        name: student.name,
        grade: student.grade,
        section: student.section,
        created_at: student.created_at
      });
      console.log(`✅ Added student: ${student.name} (${student.id})`);
    }
    
    console.log('\n🎉 Test data setup completed successfully!');
    console.log('\nSample QR codes to test with:');
    sampleStudents.forEach(student => {
      console.log(`- ${student.id} (${student.name})`);
    });
    
  } catch (error) {
    console.error('❌ Error setting up test data:', error);
  }
}

// Run the setup
setupTestData();

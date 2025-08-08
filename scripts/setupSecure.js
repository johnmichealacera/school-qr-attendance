#!/usr/bin/env node

// Secure Firebase Configuration Setup Script
// This script helps set up Firebase configuration securely

const fs = require('fs');
const path = require('path');

console.log('🔒 Setting up Secure Firebase Configuration...\n');

const projectRoot = path.join(__dirname, '..');
const localConfigPath = path.join(projectRoot, 'firebase.config.local.js');
const exampleConfigPath = path.join(projectRoot, 'firebase.config.local.js.example');

// Check if local config already exists
if (fs.existsSync(localConfigPath)) {
  console.log('✅ firebase.config.local.js already exists');
  console.log('   If you need to update it, edit the file manually.\n');
} else {
  // Check if example exists
  if (fs.existsSync(exampleConfigPath)) {
    try {
      // Copy example to local config
      fs.copyFileSync(exampleConfigPath, localConfigPath);
      console.log('✅ Created firebase.config.local.js from template');
      console.log('   Please edit this file with your actual Firebase credentials.\n');
    } catch (error) {
      console.error('❌ Failed to create local config file:', error.message);
    }
  } else {
    console.log('⚠️  firebase.config.local.js.example not found');
    console.log('   Creating a basic template...\n');
    
    const templateContent = `// Firebase Local Configuration
// IMPORTANT: Never commit this file to version control!

const firebaseConfig = {
  apiKey: "your-actual-api-key-here",
  authDomain: "your-project-id.firebaseapp.com",
  projectId: "your-project-id",
  storageBucket: "your-project-id.appspot.com",
  messagingSenderId: "your-messaging-sender-id",
  appId: "your-app-id"
};

export default firebaseConfig;
`;
    
    try {
      fs.writeFileSync(localConfigPath, templateContent);
      console.log('✅ Created firebase.config.local.js template');
      console.log('   Please edit this file with your actual Firebase credentials.\n');
    } catch (error) {
      console.error('❌ Failed to create local config file:', error.message);
    }
  }
}

// Check .gitignore
const gitignorePath = path.join(projectRoot, '.gitignore');
let gitignoreContent = '';

if (fs.existsSync(gitignorePath)) {
  gitignoreContent = fs.readFileSync(gitignorePath, 'utf8');
}

const requiredEntries = [
  'firebase.config.local.js',
  '.env',
  '.env.local',
  '.env.production'
];

let missingEntries = [];

requiredEntries.forEach(entry => {
  if (!gitignoreContent.includes(entry)) {
    missingEntries.push(entry);
  }
});

if (missingEntries.length > 0) {
  console.log('⚠️  Adding missing entries to .gitignore...');
  const additions = missingEntries.map(entry => `\n# Firebase configuration (sensitive)\n${entry}`).join('');
  
  try {
    fs.appendFileSync(gitignorePath, additions);
    console.log('✅ Updated .gitignore with sensitive file exclusions');
  } catch (error) {
    console.error('❌ Failed to update .gitignore:', error.message);
  }
} else {
  console.log('✅ .gitignore already includes sensitive file exclusions');
}

// Check current firebase.js
const firebasePath = path.join(projectRoot, 'firebase.js');
let firebaseContent = '';

if (fs.existsSync(firebasePath)) {
  firebaseContent = fs.readFileSync(firebasePath, 'utf8');
}

if (firebaseContent.includes('your-api-key') || firebaseContent.includes('your-project-id')) {
  console.log('✅ firebase.js is using secure configuration approach');
} else if (firebaseContent.includes('AIzaSyC') || firebaseContent.includes('firebaseapp.com')) {
  console.log('⚠️  WARNING: firebase.js contains hardcoded credentials!');
  console.log('   Please update to use environment variables or local config file.');
} else {
  console.log('✅ firebase.js appears to be configured securely');
}

console.log('\n📋 Next Steps:');
console.log('1. Edit firebase.config.local.js with your actual Firebase credentials');
console.log('2. Test configuration: npm run test-setup');
console.log('3. Start development: npm start');
console.log('4. Commit safely: git add . && git commit -m "Add QR attendance app (secure)"');

console.log('\n🔒 Security Notes:');
console.log('- firebase.config.local.js is in .gitignore and won\'t be committed');
console.log('- Only template files will be pushed to GitHub');
console.log('- Your Firebase credentials are safe and local');

console.log('\n📞 Need help? Check SECURITY_GUIDE.md for detailed instructions');

console.log('\n🎉 Secure configuration setup complete!');

#!/usr/bin/env node

const fs = require('fs');
const path = require('path');

console.log('🔑 Converting credentials.json for Vercel...\n');

try {
  // Check if credentials.json exists
  const credentialsPath = path.join(__dirname, 'credentials.json');
  
  if (!fs.existsSync(credentialsPath)) {
    console.log('❌ credentials.json not found!');
    console.log('\n📝 Please:');
    console.log('1. Download credentials.json from Google Cloud Console');
    console.log('2. Place it in this directory');
    console.log('3. Run this script again');
    process.exit(1);
  }

  // Read and parse the credentials
  const credentials = JSON.parse(fs.readFileSync(credentialsPath, 'utf8'));
  
  // Convert to single line for environment variable
  const credentialsString = JSON.stringify(credentials);
  
  console.log('✅ Credentials converted successfully!\n');
  console.log('📋 Copy this value for GOOGLE_SERVICE_ACCOUNT_CREDENTIALS in Vercel:\n');
  console.log('='.repeat(80));
  console.log(credentialsString);
  console.log('='.repeat(80));
  
  console.log('\n📝 Instructions:');
  console.log('1. Copy the text above (between the = lines)');
  console.log('2. Go to your Vercel project dashboard');
  console.log('3. Go to Settings → Environment Variables');
  console.log('4. Add new variable:');
  console.log('   - Name: GOOGLE_SERVICE_ACCOUNT_CREDENTIALS');
  console.log('   - Value: Paste the copied text');
  console.log('5. Click Save');
  
} catch (error) {
  console.error('❌ Error:', error.message);
  console.log('\n📝 Make sure credentials.json is valid JSON format');
} 
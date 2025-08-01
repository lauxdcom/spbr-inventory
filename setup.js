#!/usr/bin/env node

const fs = require('fs');
const path = require('path');
const readline = require('readline');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

console.log('🚀 Inventory Counter Setup\n');

function question(prompt) {
  return new Promise((resolve) => {
    rl.question(prompt, resolve);
  });
}

async function setup() {
  try {
    // Check if .env already exists
    if (fs.existsSync('.env')) {
      const overwrite = await question('A .env file already exists. Overwrite? (y/N): ');
      if (overwrite.toLowerCase() !== 'y') {
        console.log('Setup cancelled.');
        rl.close();
        return;
      }
    }

    console.log('\n📋 Configuration Setup\n');

    // Get spreadsheet ID
    const spreadsheetId = await question('Enter your Google Sheets Spreadsheet ID: ');
    if (!spreadsheetId) {
      console.log('❌ Spreadsheet ID is required!');
      rl.close();
      return;
    }

    // Get credentials file path
    const credentialsPath = await question('Enter path to your credentials.json file (or press Enter for ./credentials.json): ');
    const finalCredentialsPath = credentialsPath || './credentials.json';

    // Get port
    const port = await question('Enter port number (or press Enter for 3000): ');
    const finalPort = port || '3000';

    // Create .env file
    const envContent = `# Google Sheets Configuration
SPREADSHEET_ID=${spreadsheetId}
GOOGLE_APPLICATION_CREDENTIALS=${finalCredentialsPath}

# Server Configuration
PORT=${finalPort}
`;

    fs.writeFileSync('.env', envContent);

    console.log('\n✅ Configuration saved to .env file!');
    console.log('\n📝 Next steps:');
    console.log('1. Make sure your credentials.json file is in the correct location');
    console.log('2. Share your Google Sheets with the service account email');
    console.log('3. Run: npm install');
    console.log('4. Run: npm start');
    console.log('\n🎉 Your inventory counter is ready to use!');

  } catch (error) {
    console.error('❌ Setup failed:', error.message);
  } finally {
    rl.close();
  }
}

setup(); 
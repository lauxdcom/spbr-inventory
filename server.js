const express = require('express');
const { google } = require('googleapis');
const cors = require('cors');
const bodyParser = require('body-parser');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(express.static('public'));

// Google Sheets API setup
let auth = new google.auth.GoogleAuth({
  keyFile: process.env.GOOGLE_APPLICATION_CREDENTIALS || 'credentials.json',
  scopes: ['https://www.googleapis.com/auth/spreadsheets'],
});

// For hosting platforms, we might need to use service account credentials directly
if (process.env.GOOGLE_SERVICE_ACCOUNT_CREDENTIALS) {
  const credentials = JSON.parse(process.env.GOOGLE_SERVICE_ACCOUNT_CREDENTIALS);
  auth = new google.auth.GoogleAuth({
    credentials: credentials,
    scopes: ['https://www.googleapis.com/auth/spreadsheets'],
  });
}

const sheets = google.sheets({ version: 'v4', auth });

// Configuration
const SPREADSHEET_ID = process.env.SPREADSHEET_ID;
const RANGE = 'A:Z'; // Adjust based on your actual data range

// Routes
app.get('/api/items', async (req, res) => {
  try {
    const response = await sheets.spreadsheets.values.get({
      spreadsheetId: SPREADSHEET_ID,
      range: RANGE,
    });

    const rows = response.data.values;
    if (!rows || rows.length === 0) {
      return res.json([]);
    }

    // Assuming first row contains headers
    const headers = rows[0];
    const items = rows.slice(1).map((row, index) => {
      const item = {};
      headers.forEach((header, i) => {
        item[header] = row[i] || '';
      });
      item.rowIndex = index + 2; // +2 because we start from row 2 (after headers)
      return item;
    });

    res.json(items);
  } catch (error) {
    console.error('Error fetching items:', error);
    res.status(500).json({ error: 'Failed to fetch items' });
  }
});

app.post('/api/update-count', async (req, res) => {
  try {
    const { rowIndex, newCount, date } = req.body;
    
    // Find the column for today's date or create a new one
    const response = await sheets.spreadsheets.values.get({
      spreadsheetId: SPREADSHEET_ID,
      range: 'A1:Z1', // Get headers
    });

    const headers = response.data.values[0];
    let dateColumn = headers.findIndex(header => header === date);
    
    if (dateColumn === -1) {
      // Date column doesn't exist, we'll need to add it
      // For now, let's use a placeholder approach
      dateColumn = headers.length;
    }

    // Update the cell with the new count
    const range = `${String.fromCharCode(65 + dateColumn)}${rowIndex}`;
    await sheets.spreadsheets.values.update({
      spreadsheetId: SPREADSHEET_ID,
      range: range,
      valueInputOption: 'RAW',
      resource: {
        values: [[newCount]]
      }
    });

    res.json({ success: true });
  } catch (error) {
    console.error('Error updating count:', error);
    res.status(500).json({ error: 'Failed to update count' });
  }
});

app.get('/', (req, res) => {
  res.sendFile(__dirname + '/public/index.html');
});

// Health check endpoint for hosting platforms
app.get('/health', (req, res) => {
  res.json({ status: 'OK', timestamp: new Date().toISOString() });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
}); 
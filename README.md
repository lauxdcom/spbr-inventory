# Inventory Counter

A modern web application for conducting inventory counts with Google Sheets integration. This application allows employees to efficiently count inventory items one by one, with a clean and intuitive interface.

## Features

- 📊 **Google Sheets Integration**: Direct connection to your inventory spreadsheet
- 📱 **Responsive Design**: Works on desktop, tablet, and mobile devices
- 🔄 **Progress Tracking**: Visual progress bar showing completion status
- 📝 **Notes Support**: Add notes for each item during counting
- ⚡ **Fast Navigation**: Quick navigation between items with keyboard support
- 🎯 **One-by-One Display**: Focus on one item at a time for accurate counting

## Setup Instructions

### 1. Prerequisites

- Node.js (version 14 or higher)
- A Google Sheets spreadsheet with your inventory data
- Google Cloud Project with Sheets API enabled

### 2. Google Sheets Setup

1. **Create a Google Cloud Project**:
   - Go to [Google Cloud Console](https://console.cloud.google.com/)
   - Create a new project or select an existing one
   - Enable the Google Sheets API

2. **Create Service Account Credentials**:
   - In your Google Cloud Project, go to "APIs & Services" > "Credentials"
   - Click "Create Credentials" > "Service Account"
   - Download the JSON credentials file
   - Place it in your project root as `credentials.json`

3. **Share Your Spreadsheet**:
   - Open your Google Sheets inventory spreadsheet
   - Click "Share" and add your service account email (found in the credentials JSON)
   - Give it "Editor" permissions

### 3. Application Setup

1. **Install Dependencies**:
   ```bash
   npm install
   ```

2. **Configure Environment Variables**:
   ```bash
   cp env.example .env
   ```
   
   Edit `.env` and add your configuration:
   ```
   SPREADSHEET_ID=your_spreadsheet_id_here
   GOOGLE_APPLICATION_CREDENTIALS=./credentials.json
   PORT=3000
   ```

3. **Get Your Spreadsheet ID**:
   - Open your Google Sheets spreadsheet
   - The ID is in the URL: `https://docs.google.com/spreadsheets/d/SPREADSHEET_ID/edit`

### 4. Run the Application

```bash
# Development mode (with auto-restart)
npm run dev

# Production mode
npm start
```

The application will be available at `http://localhost:3000`

## Usage

1. **Open the Application**: Navigate to `http://localhost:3000` in your browser
2. **Start Counting**: The application will load your inventory items from Google Sheets
3. **Enter Counts**: For each item:
   - View the current stock level
   - Enter the new count in the input field
   - Add optional notes
   - Click "Submit & Next" or press Enter
4. **Navigate**: Use Previous/Next buttons or keyboard navigation
5. **Track Progress**: Monitor your progress with the progress bar
6. **Complete**: When finished, you'll see a completion message

## Spreadsheet Format

Your Google Sheets should have the following columns (headers in row 1):

- **SID**: Product identifier
- **Product Name**: Name of the product
- **Size**: Product size
- **Size Units**: Units for size (e.g., oz, ml, etc.)
- **Price**: Product price
- **Stock Aug**: Current stock level (August)
- **Min Level**: Minimum stock level
- **re-stock Quantity**: Reorder quantity
- **Supplier**: Supplier information
- **re-stock Price**: Restock price
- **Stock July**: Previous month's stock
- **Category**: Product category
- **Date columns**: Daily count columns (e.g., Thu 7/24, Fri 7/25, etc.)
- **Barcode/QR2-Data**: Barcode data
- **Barcode/QR2-Type**: Barcode type
- **Notes**: General notes
- **Value**: Product value
- **Tags**: Product tags
- **Photo1**: Product photo URL

## API Endpoints

- `GET /api/items` - Fetch all inventory items
- `POST /api/update-count` - Update item count for a specific date
- `GET /` - Serve the main application interface

## Customization

### Adding New Date Columns

The application automatically creates new date columns when counting. The date format used is:
```
Weekday Month/Day (e.g., "Thu 7/24")
```

### Modifying the Interface

- **Styling**: Edit `public/styles.css` to customize the appearance
- **Functionality**: Modify `public/script.js` for behavior changes
- **Data Mapping**: Update the column mappings in `server.js` if your spreadsheet has different headers

## Troubleshooting

### Common Issues

1. **"Failed to load inventory data"**:
   - Check your Google Sheets API credentials
   - Verify the spreadsheet ID is correct
   - Ensure the service account has access to the spreadsheet

2. **"No items found"**:
   - Verify your spreadsheet has data in the expected format
   - Check that the first row contains headers
   - Ensure the data range includes all your items

3. **"Failed to save count"**:
   - Check your internet connection
   - Verify the service account has edit permissions
   - Check the browser console for detailed error messages

### Debug Mode

To enable debug logging, add this to your `.env` file:
```
DEBUG=true
```

## Security Considerations

- Keep your `credentials.json` file secure and never commit it to version control
- Use environment variables for sensitive configuration
- Consider implementing user authentication for production use
- Regularly rotate your Google Cloud service account keys

## License

MIT License - feel free to use and modify as needed.

## Support

For issues or questions:
1. Check the troubleshooting section above
2. Review the browser console for error messages
3. Verify your Google Sheets setup and permissions 
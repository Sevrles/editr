# Giphy Mouse Cursor Chrome Extension

A fun Chrome extension that lets you change your mouse cursor to any GIF from Giphy!

## Features

- Search and browse GIFs from Giphy's massive library
- Set any GIF as your custom mouse cursor
- Adjustable cursor size (16px to 48px)
- Enable/disable custom cursor with one click
- Works on all websites
- Saves your preferences
- Beautiful, modern UI

## Screenshots

The extension includes:
- A search interface to find GIFs
- Grid view of search results
- Size adjustment controls
- Enable/disable toggle
- Reset to default cursor option

## Installation

### Step 1: Get a Giphy API Key

1. Go to [Giphy Developers](https://developers.giphy.com/)
2. Sign up or log in
3. Create a new app
4. Copy your API key

### Step 2: Load the Extension in Chrome

1. Open Chrome and navigate to `chrome://extensions/`
2. Enable "Developer mode" (toggle in top-right corner)
3. Click "Load unpacked"
4. Select the `giphy-cursor-extension` folder
5. The extension should now appear in your extensions list

### Step 3: Add Icons (Optional)

The extension works without custom icons, but you can add them:
1. See `icons/ICONS_README.md` for instructions
2. Add three PNG files: `icon16.png`, `icon48.png`, `icon128.png`

If you skip this step, Chrome will use a default icon.

### Step 4: Configure the Extension

1. Click the extension icon in your Chrome toolbar
2. Paste your Giphy API key in the input field
3. Click "Save API Key"
4. You're ready to go!

## Usage

### Setting a Custom Cursor

1. Click the extension icon
2. Type a search term (e.g., "arrow", "pointer", "hand", "sparkle")
3. Click "Search"
4. Browse the GIF results
5. Click on any GIF to set it as your cursor
6. Adjust the cursor size using the dropdown if needed
7. The cursor will change immediately (you may need to refresh some pages)

### Changing Cursor Size

1. Use the "Cursor Size" dropdown to select:
   - Small (16px)
   - Medium (24px)
   - Large (32px) - Default
   - Extra Large (48px)
2. The size updates immediately for the current cursor

### Disabling the Custom Cursor

1. Click "Disable Custom Cursor" to temporarily turn off your custom cursor
2. Click "Enable Custom Cursor" to turn it back on
3. Your cursor selection is saved

### Resetting to Default

1. Click "Reset to Default Cursor" to remove all custom cursors
2. Your mouse will return to the normal system cursor

## Tips for Best Results

- Search for terms like:
  - "cursor" - for cursor-shaped GIFs
  - "arrow" - for arrow pointers
  - "hand" - for hand pointers
  - "sparkle" - for decorative cursors
  - "star" - for fun effects
  - "rainbow" - for colorful cursors

- Start with 32px size and adjust based on your preference
- Some websites may override cursor styles - refresh the page if needed
- Smaller, simpler GIFs work best as cursors
- GIFs with transparent backgrounds look more natural

## File Structure

```
giphy-cursor-extension/
├── manifest.json       # Extension configuration
├── popup.html          # Extension popup UI
├── popup.css           # Popup styling
├── popup.js            # Popup logic and Giphy API integration
├── content.js          # Content script that changes cursor
├── cursor.css          # CSS for cursor styling
├── icons/              # Extension icons
│   ├── ICONS_README.md
│   └── create-icons.html
└── README.md           # This file
```

## How It Works

1. **Popup Interface**: Provides a search interface to browse Giphy GIFs
2. **Giphy API**: Fetches GIF URLs based on search queries
3. **Chrome Storage**: Saves your API key, selected cursor, and preferences
4. **Content Script**: Injects custom CSS to apply the cursor to web pages
5. **Dynamic Updates**: Changes cursor in real-time when you select a new GIF

## Technical Details

- **Manifest Version**: 3 (latest Chrome extension format)
- **Permissions**:
  - `storage` - To save your preferences and API key
  - `activeTab` - To update cursor on current tab
- **Host Permissions**:
  - `https://api.giphy.com/*` - To fetch GIFs from Giphy

## Troubleshooting

### Cursor doesn't change
- Make sure you've saved your API key
- Try refreshing the page after selecting a cursor
- Check that "Custom Cursor" is enabled

### Search isn't working
- Verify your API key is correct
- Check your internet connection
- Make sure you haven't exceeded Giphy's API rate limits

### Cursor is too big/small
- Adjust the cursor size in the dropdown menu
- Try different sizes for different GIFs

### Extension icon not showing
- Add custom icons (see `icons/ICONS_README.md`)
- Or remove icon references from `manifest.json`

## Privacy

- This extension only stores data locally in Chrome's sync storage
- Your API key and preferences are not sent anywhere except to Giphy's API
- No tracking or analytics are included
- All data stays on your device

## Credits

- Built with Chrome Extension Manifest V3
- GIFs powered by [Giphy API](https://developers.giphy.com/)
- Created as a fun project to customize your browsing experience

## License

MIT License - Feel free to modify and use as you like!

## Contributing

Found a bug or have a feature request? Feel free to:
1. Fork the project
2. Make your changes
3. Submit a pull request

## Future Enhancements

Possible features for future versions:
- Multiple cursor styles for different elements (links, text, etc.)
- Favorite GIFs collection
- Recently used cursors
- Import/export cursor collections
- Animated cursor trails
- Per-website cursor settings

Enjoy your custom Giphy cursor!

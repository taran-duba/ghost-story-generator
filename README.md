# Spooky Story Generator 🎃👻

A simple web application that generates random spooky Halloween stories using Google's Gemini API. Features a dark, atmospheric design with Halloween-themed fonts and animations.

## Features

- 🎃 Generate random spooky stories with a single click
- 🌑 Dark Halloween-themed UI with animated effects
- 🔤 Spooky fonts (Creepster, Nosifer, Eater) from Google Fonts
- 📱 Responsive design for mobile and desktop
- 🔑 Secure API key storage in browser localStorage

## Setup

### 1. Get a Gemini API Key

1. Go to [Google AI Studio](https://makersuite.google.com/app/apikey)
2. Sign in with your Google account
3. Click "Create API Key" or "Get API Key"
4. Copy your API key

### 2. Run the Application

Since this is a simple static web app, you have several options:

#### Option A: Open directly in browser
1. Simply open `index.html` in your web browser
2. Enter your Gemini API key in the input field
3. Click "Save Key"
4. Click "Generate Spooky Story" to create your first story!

#### Option B: Use a local server (recommended)

**Using Python:**
```bash
# Python 3
python3 -m http.server 8000

# Python 2
python -m SimpleHTTPServer 8000
```

**Using Node.js (http-server):**
```bash
npx http-server -p 8000
```

Then open `http://localhost:8000` in your browser.

**Using PHP:**
```bash
php -S localhost:8000
```

## Usage

1. Enter your Gemini API key in the provided input field
2. Click "Save Key" to store it (saved in browser localStorage)
3. Click the "🎃 Generate Spooky Story 🎃" button
4. Wait a few seconds while the story is generated
5. Read your spooky story!

## Security Note

⚠️ **Important**: The API key is stored in browser localStorage and sent directly from your browser to the Gemini API. This means the key will be visible in your browser's developer tools and network requests. For production use, consider implementing a backend proxy to keep your API key secure.

## Files

- `index.html` - Main HTML structure
- `styles.css` - Dark Halloween-themed styling
- `script.js` - JavaScript logic for API calls and UI interaction
- `README.md` - This file

## API Requirements

This app requires a valid Google Gemini API key. The free tier should be sufficient for personal use.

## Browser Compatibility

Works in all modern browsers that support:
- ES6 JavaScript (async/await, fetch API)
- CSS animations
- localStorage

## License

Feel free to use and modify this project as you wish!


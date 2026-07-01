# AI Autocomplete Chrome Extension

## Overview

AI Autocomplete Chrome Extension is a Chrome extension that provides AI-powered autocomplete suggestions while users type on websites.

The extension detects editable text fields, sends the current text to Google's Gemini API, and displays an autocomplete suggestion. Users can accept the suggestion by pressing the **Tab** key.

---

## Features

- AI-powered autocomplete suggestions
- Works on input fields, textareas, and many contenteditable editors
- Accept suggestions using the **Tab** key
- Hide suggestions using the **Escape** key
- Handles cursor position and text selection
- Debounced API requests for better performance
- Uses Gemini API for generating suggestions

---

## Technologies Used

- JavaScript
- HTML
- CSS
- Chrome Extensions Manifest V3
- Chrome Storage API
- Chrome Runtime Messaging
- Background Service Worker
- Gemini API

---

## Project Structure

```
AI-Autocomplete-Extension/
│
├── manifest.json
├── content.js
├── content.css
├── background.js
├── options.html
├── options.js
└── README.md
```

---

## Installation

### 1. Clone the repository

```bash
git clone https://github.com/your-username/AI-Autocomplete-Extension.git
```

Or download the ZIP file.

---

### 2. Open Chrome Extensions

Open

```
chrome://extensions
```

Enable **Developer Mode**.

Click **Load unpacked**.

Select the project folder.

---

### 3. Configure Gemini API

Open the extension options.

Paste your Gemini API Key.

Click **Save**.

---

## Usage

1. Open any supported website.
2. Start typing inside a text field.
3. Wait for the AI suggestion.
4. Press **Tab** to accept it.
5. Press **Escape** to dismiss it.

---

## Supported Elements

- Input
- Textarea
- Contenteditable (supported on many websites)

---

## Known Limitations

Some websites use highly customized editors that may require additional handling.

---

## Future Improvements

- True inline ghost text
- Better support for complex editors
- Popup settings page
- Multiple AI providers
- Custom suggestion settings
- Better loading indicators

---

## Author

Ibrahim Bileh



<img width="1336" height="717" alt="image" src="https://github.com/user-attachments/assets/adfbc651-66b4-4b0c-a4e9-5067e8bdb3b0" />
<img width="1290" height="536" alt="image" src="https://github.com/user-attachments/assets/e2d93433-867b-4101-919c-c15ffa82caa2" />
<img width="806" height="434" alt="image" src="https://github.com/user-attachments/assets/031fe70b-ef18-42f2-bee4-c2b58263f845" />
<img width="776" height="290" alt="image" src="https://github.com/user-attachments/assets/f720f0de-e660-4b4e-af0f-3a658eb6bc3e" />





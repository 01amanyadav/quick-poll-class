# Quick Polls - Real-Time Classroom Polling System

A lightweight, real-time classroom polling system that enables teachers to collect instant, anonymous feedback from students during lectures. Built with simple HTML, CSS, and JavaScript using Firebase Realtime Database.

[![Live Demo](https://img.shields.io/badge/Live%20Demo-Quick%20Polls-blue)](https://quick-polls-class.web.app)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

## 🌐 Live Website

**The application is now live and ready to use:**

- **Main Site**: https://quick-polls-class.web.app
- **Teacher Dashboard**: https://quick-polls-class.web.app/teacher.html
- **Student View**: Use the shareable link from the teacher dashboard

## Features

- ✅ **Simple & Fast**: No React, no bundler, no npm - just pure HTML/CSS/JS
- 📱 **Mobile-Friendly**: Works on any device with a web browser
- 🔄 **Real-Time Updates**: Live results update instantly as students vote
- 🔒 **Anonymous Voting**: Students vote without logging in
- 📊 **Multiple Poll Types**: Pace checks, Yes/No questions, and Multiple Choice
- 🔗 **Shareable Links**: Fixed link per teacher with QR code support
- 💨 **Low Bandwidth**: Optimized for slow connections

## Quick Start

1. **Clone the repository:**
   ```bash
   git clone https://github.com/yourusername/quick-polls.git
   cd quick-polls
   ```

2. **Set up Firebase configuration:**
   ```bash
   cp firebase-config.example.js firebase-config.js
   ```
   Then edit `firebase-config.js` with your Firebase credentials (see Setup Instructions below).

3. **Open in browser:**
   - Simply open `index.html` in your browser, or
   - Use a local server: `python -m http.server 8000`

## Setup Instructions

### 1. Firebase Setup

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Create a new project (or use an existing one)
3. Enable **Realtime Database** (not Firestore)
4. Copy your Firebase configuration from Project Settings → General → Your apps → Web app config

### 2. Configure Firebase

1. Copy the example configuration file:
   ```bash
   cp firebase-config.example.js firebase-config.js
   ```

2. Open `firebase-config.js` and replace the placeholder values with your Firebase configuration:

```javascript
const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_PROJECT_ID.firebaseapp.com",
  databaseURL: "https://YOUR_PROJECT_ID-default-rtdb.firebaseio.com/",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_PROJECT_ID.appspot.com",
  messagingSenderId: "YOUR_SENDER_ID",
  appId: "YOUR_APP_ID"
};
```

### 3. Firebase Database Rules

In Firebase Console → Realtime Database → Rules, set the following rules:

```json
{
  "rules": {
    "teachers": {
      "$teacherId": {
        ".read": true,
        ".write": true,
        "polls": {
          ".read": true,
          ".write": true
        },
        "activePoll": {
          ".read": true,
          ".write": true
        }
      }
    }
  }
}
```

**Note**: These rules allow public read/write access. For production, consider adding authentication or restricting write access to specific teacher IDs.

### 4. Local Testing

1. Open `teacher.html` in a web browser
2. Your teacher ID will be automatically generated and stored in localStorage
3. Copy the shareable link and open it in another browser/device as `student.html`
4. Create a poll and watch results update in real-time!

### 5. Deploy to Firebase Hosting

**Status**: ✅ Already deployed to Firebase Hosting

The application is live at: **https://quick-polls-class.web.app**

To update the deployment after making changes:

1. Make sure you're logged in:
   ```bash
   firebase login
   ```

2. Deploy changes:
   ```bash
   firebase deploy --only hosting
   ```

For initial setup (if deploying a new project):
1. Install Firebase CLI: `npm install -g firebase-tools`
2. Login: `firebase login`
3. Initialize: `firebase init hosting`
4. Deploy: `firebase deploy --only hosting`

## Usage

### For Teachers

1. Visit the [Teacher Dashboard](https://quick-polls-class.web.app/teacher.html) or open `teacher.html` locally
2. Share the link or QR code with your students
3. Create polls:
   - **Pace Check**: Quick 3-option poll (Too Slow, Just Right, Too Fast)
   - **Yes/No**: Simple binary question
   - **Multiple Choice**: Custom question with comma-separated options
4. Watch results update in real-time
5. Click "End Current Poll" to stop accepting votes

### For Students

1. Open the link shared by your teacher (or scan the QR code)
2. Wait for a poll to appear
3. Tap your answer with one click
4. See confirmation that your vote was submitted
5. Wait for the next poll

## File Structure

```
quick-polls/
├── teacher.html              # Teacher dashboard
├── student.html              # Student voting interface
├── index.html                # Welcome page
├── app.js                    # Main application logic
├── firebase-config.example.js # Firebase configuration template
├── firebase-config.js        # Firebase configuration (create from example)
├── style.css                 # Styling
├── firebase.json             # Firebase hosting configuration
├── database.rules.json       # Firebase database rules
├── README.md                 # This file
├── LICENSE                   # MIT License
└── .gitignore               # Git ignore rules
```

## Technical Details

- **No Dependencies**: Uses Firebase SDK loaded from CDN
- **Real-Time Sync**: Firebase Realtime Database for instant updates
- **Anonymous Voting**: Each vote gets a unique ID, no user authentication
- **LocalStorage**: Teacher ID stored in browser for persistence
- **QR Codes**: Generated via QR Server API (no library needed)

## Browser Support

Works on all modern browsers:
- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

Free to use for educational and commercial purposes.

## Support

For issues or questions, check:
- Firebase Console for database errors
- Browser console for JavaScript errors
- Network tab for connection issues


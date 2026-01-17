# Quick Polls - Real-Time Classroom Polling System

A lightweight, real-time classroom polling system that enables teachers to collect instant, anonymous feedback from students during lectures. Built with simple HTML, CSS, and JavaScript using Firebase Realtime Database.

## Features

- ✅ **Simple & Fast**: No React, no bundler, no npm - just pure HTML/CSS/JS
- 📱 **Mobile-Friendly**: Works on any device with a web browser
- 🔄 **Real-Time Updates**: Live results update instantly as students vote
- 🔒 **Anonymous Voting**: Students vote without logging in
- 📊 **Multiple Poll Types**: Pace checks, Yes/No questions, and Multiple Choice
- 🔗 **Shareable Links**: Fixed link per teacher with QR code support
- 💨 **Low Bandwidth**: Optimized for slow connections

## Setup Instructions

### 1. Firebase Setup

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Create a new project (or use an existing one)
3. Enable **Realtime Database** (not Firestore)
4. Copy your Firebase configuration from Project Settings → General → Your apps → Web app config

### 2. Configure Firebase

1. Open `firebase-config.js`
2. Replace the placeholder values with your Firebase configuration:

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

### 5. Deploy to Firebase Hosting (Optional)

1. Install Firebase CLI:
   ```bash
   npm install -g firebase-tools
   ```

2. Login to Firebase:
   ```bash
   firebase login
   ```

3. Initialize Firebase Hosting:
   ```bash
   firebase init hosting
   ```
   - Select your Firebase project
   - Set public directory to `.` (current directory)
   - Configure as single-page app: No
   - Set up automatic builds: No

4. Deploy:
   ```bash
   firebase deploy --only hosting
   ```

5. Your app will be available at `https://YOUR_PROJECT_ID.web.app`

## Usage

### For Teachers

1. Open `teacher.html` in your browser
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
├── teacher.html          # Teacher dashboard
├── student.html          # Student voting interface
├── app.js                # Main application logic
├── firebase-config.js    # Firebase configuration
├── style.css             # Styling
├── README.md             # This file
└── database.rules.json   # Firebase database rules (optional)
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

## License

Free to use for educational purposes.

## Support

For issues or questions, check:
- Firebase Console for database errors
- Browser console for JavaScript errors
- Network tab for connection issues


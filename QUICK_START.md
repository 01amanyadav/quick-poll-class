# Quick Start Guide - How to Run Quick Polls

## Prerequisites
- ✅ Firebase is already configured in `firebase-config.js`
- ⚠️ You need to set up Firebase Database Rules

## Step 1: Set Up Firebase Database Rules

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Select your project: **quick-polls-class**
3. Click on **Realtime Database** in the left menu
4. Click on the **Rules** tab
5. Copy and paste these rules:

```json
{
  "rules": {
    "teachers": {
      "$teacherId": {
        ".read": true,
        ".write": true,
        "polls": {
          ".read": true,
          ".write": true,
          "$pollId": {
            "votes": {
              ".read": true,
              ".write": true
            }
          }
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

6. Click **Publish**

## Step 2: Run the Project Locally

You have several options:

### Option A: Using Python (Easiest - Recommended)

1. Open a terminal in the project folder
2. Run one of these commands:

**Python 3:**
```bash
python -m http.server 8000
```

**Python 2:**
```bash
python -m SimpleHTTPServer 8000
```

3. Open your browser and go to:
   - `http://localhost:8000/teacher.html` (for teacher dashboard)
   - `http://localhost:8000/index.html` (for welcome page)

### Option B: Using Node.js (http-server)

1. Install http-server globally:
   ```bash
   npm install -g http-server
   ```

2. Run the server:
   ```bash
   http-server -p 8000
   ```

3. Open `http://localhost:8000/teacher.html` in your browser

### Option C: Using VS Code Live Server Extension

1. Install the "Live Server" extension in VS Code
2. Right-click on `teacher.html` or `index.html`
3. Select "Open with Live Server"
4. The page will open automatically in your browser

### Option D: Direct File Opening (May have limitations)

1. Simply double-click `teacher.html` or `index.html`
2. ⚠️ Note: Some browsers may block Firebase requests when opening files directly
3. If you see errors, use one of the server options above

## Step 3: Test the Application

1. **Open Teacher Dashboard:**
   - Go to `http://localhost:8000/teacher.html`
   - You should see your shareable link and QR code

2. **Open Student View:**
   - Copy the shareable link from the teacher dashboard
   - Open it in a new browser tab or on another device
   - Or go directly to `http://localhost:8000/student.html?teacher=YOUR_TEACHER_ID`

3. **Create a Poll:**
   - In the teacher dashboard, enter a question (optional)
   - Click "Pace Check", "Yes / No", or "Multiple Choice"
   - Watch results appear in real-time!

## Troubleshooting

### Firebase Errors
- Check browser console (F12) for error messages
- Verify database rules are published in Firebase Console
- Make sure Realtime Database is enabled (not Firestore)

### Link Not Showing
- Refresh the page (F5)
- Check browser console for errors
- Make sure Firebase scripts are loading (check Network tab)

### Votes Not Appearing
- Check Firebase Console → Realtime Database → Data tab
- Verify database rules allow read/write
- Check browser console for errors

## Next Steps

Once everything works locally, you can deploy to Firebase Hosting:

```bash
# Install Firebase CLI (if not already installed)
npm install -g firebase-tools

# Login
firebase login

# Initialize (if not already done)
firebase init hosting
# Select: Use existing project → quick-polls-class
# Public directory: . (current directory)
# Single-page app: No
# Automatic builds: No

# Deploy
firebase deploy --only hosting
```

Your app will be live at: `https://quick-polls-class.web.app`


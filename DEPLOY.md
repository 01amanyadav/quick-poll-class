# Deployment Guide - Quick Polls

## Step 1: Login to Firebase

Open a terminal/command prompt in this directory and run:

```bash
firebase login
```

This will:
- Open your browser
- Ask you to sign in with your Google account
- Authorize Firebase CLI

**Note:** Make sure you're logged into the same Google account that owns the Firebase project `quick-polls-class`.

## Step 2: Initialize Firebase Hosting (if needed)

If you haven't initialized Firebase hosting yet, run:

```bash
firebase init hosting
```

When prompted:
- **Select an option:** Use an existing project
- **Select a default Firebase project:** `quick-polls-class`
- **What do you want to use as your public directory?** `.` (press Enter for current directory)
- **Configure as a single-page app?** `No`
- **Set up automatic builds and deploys with GitHub?** `No`
- **File firebase.json already exists. Overwrite?** `No` (keep existing)

## Step 3: Deploy

Once logged in, deploy your app:

```bash
firebase deploy --only hosting
```

This will:
- Upload all your files to Firebase Hosting
- Show you the deployment URL
- Your app will be live at: `https://quick-polls-class.web.app`

## Step 4: Verify Deployment

1. Visit your deployed URL: `https://quick-polls-class.web.app`
2. Test the teacher dashboard
3. Test the student view
4. Make sure Firebase database rules are set in Firebase Console

## Quick Deploy Commands

```bash
# Login (one time only)
firebase login

# Deploy (every time you make changes)
firebase deploy --only hosting

# View deployment history
firebase hosting:channel:list
```

## Troubleshooting

### "Error: Failed to authenticate"
- Run `firebase login` again
- Make sure you're using the correct Google account

### "Error: No project active"
- Run `firebase use quick-polls-class`
- Or run `firebase init hosting` and select your project

### Files not updating after deploy
- Clear browser cache (Ctrl+Shift+R)
- Check Firebase Console → Hosting for deployment status

### Database errors after deployment
- Make sure database rules are published in Firebase Console
- Check that Realtime Database (not Firestore) is enabled

## Your Deployment URLs

After deployment, your app will be available at:
- **Production:** https://quick-polls-class.web.app
- **Custom Domain:** (if configured) https://yourdomain.com

## Next Steps After Deployment

1. ✅ Set up Firebase Database Rules (if not done)
2. ✅ Test the deployed app
3. ✅ Share the teacher dashboard URL with users
4. ✅ Consider setting up a custom domain (optional)


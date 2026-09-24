# Minus One Gaming Zone — Complete Setup Guide

**Time required:** ~30 minutes  
**Cost:** ₹0 (only domain if you want one, ~₹800–1200/year)  
**Stack:** Next.js 15 · Tailwind CSS · Firebase Firestore · Vercel · Telegram Bot

---

## Prerequisites — Install these first

| Tool | Why | Download |
|------|-----|----------|
| Node.js 18+ | Runs the project locally | https://nodejs.org → LTS version |
| Git | Version control + deploy | https://git-scm.com |
| A code editor | Edit content/config | VS Code recommended: https://code.visualstudio.com |

Also make sure you have accounts on:
- **Google** (for Firebase)
- **GitHub** (for hosting code)
- **Vercel** (for deployment — sign in with GitHub)
- **Telegram** (for booking notifications)

---

## PART 1 — Firebase Setup (Booking Database)

Firebase Firestore is the database that stores all bookings and prevents double-booking. It's 100% free for this use case.

---

### Step 1.1 — Create Firebase Project

1. Go to **https://console.firebase.google.com**
2. Click **"Add project"**
3. Project name: `minus-one-bookings` → Click **Continue**
4. On "Google Analytics" screen → Toggle it **OFF** (not needed) → Click **Create project**
5. Wait ~30 seconds → Click **Continue**

You're now inside your Firebase project dashboard.

---

### Step 1.2 — Create Firestore Database

1. In the left sidebar → Click **"Build"** to expand it
2. Click **"Firestore Database"**
3. Click the blue **"Create database"** button
4. A dialog appears:
   - Select **"Start in production mode"** → Click **Next**
   - For location, select **`asia-south1`** (this is Mumbai — closest to Bhopal) → Click **Enable**
5. Wait ~20 seconds while Firestore provisions

You'll land on the Firestore database page with an empty collection view.

---

### Step 1.3 — Set Security Rules

This is the step you were on in your screenshot. These rules allow the website to read and write bookings safely.

1. In Firestore → Click the **"Rules"** tab at the top
2. You'll see the default rules editor with `allow read, write: if false;`
3. **Select all the text** in the editor (Ctrl+A / Cmd+A)
4. **Delete it** and paste exactly this:

```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /bookings/{bookingId} {
      allow read: if true;
      allow create: if request.resource.data.keys().hasAll([
        'stationId', 'stationLabel', 'customerName', 'customerPhone',
        'date', 'timeSlot', 'durationHours', 'totalAmount', 'createdAt'
      ]);
      allow update, delete: if false;
    }
  }
}
```

5. Click **"Publish"** (top right of the editor)
6. You'll see a green "Rules published" confirmation

**What these rules do:**
- ✅ Anyone can **read** bookings → website checks slot availability
- ✅ Anyone can **create** a booking → customers book slots
- ❌ Nobody can **edit** a booking → prevents tampering
- ❌ Nobody can **delete** a booking → audit trail preserved

---

### Step 1.4 — Get Firebase Config Keys

1. Click the **gear icon ⚙️** (top left, next to "Project Overview") → **"Project settings"**
2. Scroll down to the **"Your apps"** section
3. Click **"</> Web"** icon to add a web app
4. App nickname: `minus-one-web`
5. **Do NOT** check "Firebase Hosting" (we use Vercel instead)
6. Click **"Register app"**
7. You'll see a code block like this:

```javascript
const firebaseConfig = {
  apiKey: "AIzaSyXXXXXXXXXXXXXXXXXXX",
  authDomain: "minus-one-bookings.firebaseapp.com",
  projectId: "minus-one-bookings",
  storageBucket: "minus-one-bookings.appspot.com",
  messagingSenderId: "123456789012",
  appId: "1:123456789012:web:abcdef1234567890"
};
```

8. **Copy these 6 values** — you'll need them in Step 3
9. Click **"Continue to console"**

---

## PART 2 — Telegram Bot Setup (Booking Notifications)

Every time a customer books, your Telegram group gets an instant notification with all booking details.

---

### Step 2.1 — Create a Telegram Bot

1. Open Telegram on your phone or desktop
2. Search for **@BotFather** and open that chat
3. Send the message: `/newbot`
4. BotFather asks for a **name** → Type: `Minus One Bookings`
5. BotFather asks for a **username** → Type: `minusone_bhopal_bot`
   - Must end in `bot`
   - If taken, try: `minusonegaming_bot` or `minusone_zone_bot`
6. BotFather replies with your **Bot Token** — looks like:
   ```
   7123456789:AAFxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
   ```
7. **Copy this token** and save it somewhere safe

---

### Step 2.2 — Create or Use Your Group

Skip this if you already have a Telegram group for Minus One.

1. In Telegram → Create a new group
2. Name it: `Minus One — Bookings 🎮`
3. Add your staff members to it
4. Add the bot you just created to this group
5. Go to group settings → Make the bot an **Admin** (it needs this to send messages)

---

### Step 2.3 — Get the Group Chat ID

This ID tells the bot which group to send notifications to.

1. Make sure your bot is in the group and has sent at least one message
   - In the group, type: `/start` — the bot should respond (it won't yet, but try anyway)
   - Alternatively, just send any message in the group after adding the bot
2. Open this URL in your browser — replace `YOUR_BOT_TOKEN` with your actual token:
   ```
   https://api.telegram.org/botYOUR_BOT_TOKEN/getUpdates
   ```
   Example:
   ```
   https://api.telegram.org/bot7123456789:AAFxxxxx/getUpdates
   ```
3. You'll see a JSON response. Look for this pattern:
   ```json
   "chat": {
     "id": -1001234567890,
     "title": "Minus One — Bookings 🎮",
     "type": "supergroup"
   }
   ```
4. The `id` value is your Chat ID — **copy the full number including the minus sign**
   - Group/supergroup IDs are always negative: `-1001234567890`

**If you see `{"ok":true,"result":[]}` (empty result):**
- Go to your Telegram group → send a message (e.g. "test")
- Refresh the getUpdates URL in your browser
- The chat ID should now appear

**Alternative method — using @userinfobot:**
1. Add **@userinfobot** to your group temporarily
2. It will automatically post the group's chat ID
3. Remove @userinfobot after getting the ID

---

### Step 2.4 — Test Your Bot (Optional but Recommended)

Paste this URL in your browser (fill in your token and chat ID):

```
https://api.telegram.org/botYOUR_BOT_TOKEN/sendMessage?chat_id=YOUR_CHAT_ID&text=Bot+is+connected+to+Minus+One+website!
```

If you see `{"ok":true}` and a message appears in your Telegram group, the bot is working perfectly.

---

## PART 3 — Configure the Project

### Step 3.1 — Open the Project

Unzip the downloaded `minus-one-gaming-website.zip` to a folder of your choice, e.g.:
- Windows: `C:\Projects\minus-one\`
- Mac/Linux: `~/Projects/minus-one/`

Open VS Code → File → Open Folder → select the `minus-one` folder.

---

### Step 3.2 — Fill in Environment Variables

Open the file `.env.local` in VS Code. It looks like this initially:

```env
NEXT_PUBLIC_FIREBASE_API_KEY=your_api_key_here
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
...
```

Replace every placeholder with your actual values from Parts 1 and 2:

```env
# ─── Firebase ──────────────────────────────────────────────
NEXT_PUBLIC_FIREBASE_API_KEY=AIzaSyXXXXXXXXXXXXXXXXXXX
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=minus-one-bookings.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=minus-one-bookings
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=minus-one-bookings.appspot.com
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=123456789012
NEXT_PUBLIC_FIREBASE_APP_ID=1:123456789012:web:abcdef1234567890

# ─── Telegram ───────────────────────────────────────────────
NEXT_PUBLIC_TELEGRAM_BOT_TOKEN=7123456789:AAFxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
NEXT_PUBLIC_TELEGRAM_CHAT_ID=-1001234567890
```

**Important:** No quotes around values, no spaces around `=`

Save the file (Ctrl+S / Cmd+S).

---

### Step 3.3 — Install Dependencies & Test Locally

Open a terminal in VS Code (Terminal → New Terminal) and run:

```bash
npm install
npm run dev
```

Open your browser → go to **http://localhost:3000**

The website should be live locally. Try making a test booking:
1. Pick any station
2. Pick today's date and any time slot
3. Enter a name and phone number
4. Confirm — check if your Telegram group gets a notification
5. Go to Firebase Console → Firestore → you should see a `bookings` collection with your test entry

If both work, you're ready to deploy!

---

## PART 4 — Deploy to Vercel (Free Hosting)

### Step 4.1 — Push Code to GitHub

In VS Code terminal:

```bash
git init
git add .
git commit -m "Initial commit — Minus One Gaming Zone website"
```

Now go to **https://github.com** → Click **"New"** (green button, top left) → Create a new repository:
- Repository name: `minus-one-website`
- Visibility: **Private** (recommended — keeps your env vars away from public)
- Do NOT initialize with README
- Click **"Create repository"**

GitHub will show you commands. Run the ones under "…or push an existing repository":

```bash
git remote add origin https://github.com/YOUR_USERNAME/minus-one-website.git
git branch -M main
git push -u origin main
```

---

### Step 4.2 — Deploy on Vercel

1. Go to **https://vercel.com** → Sign in with GitHub
2. Click **"Add New Project"** (top right)
3. Find and click **"Import"** next to your `minus-one-website` repo
4. On the configuration screen:
   - Framework: **Next.js** (auto-detected ✓)
   - Root directory: leave as `./`
   - **Before clicking Deploy** → scroll down to **"Environment Variables"**
5. Add each variable one by one — click "Add" after each:

| Name | Value |
|------|-------|
| `NEXT_PUBLIC_FIREBASE_API_KEY` | your api key |
| `NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN` | your_project.firebaseapp.com |
| `NEXT_PUBLIC_FIREBASE_PROJECT_ID` | your project id |
| `NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET` | your_project.appspot.com |
| `NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID` | your sender id |
| `NEXT_PUBLIC_FIREBASE_APP_ID` | your app id |
| `NEXT_PUBLIC_TELEGRAM_BOT_TOKEN` | your bot token |
| `NEXT_PUBLIC_TELEGRAM_CHAT_ID` | your chat id (with minus sign) |

6. Click **"Deploy"**
7. Vercel builds and deploys in ~2 minutes
8. You get a live URL like: `https://minus-one-website.vercel.app`

**Test the live site** — make a booking and verify:
- ✅ Booking appears in Firebase Firestore
- ✅ Telegram group gets the notification

---

### Step 4.3 — Add Custom Domain (Optional)

If you want `www.minusonebhopal.com` instead of the Vercel URL:

1. Buy a domain from GoDaddy or Namecheap (~₹800–1200/year)
2. In Vercel → your project → **Settings → Domains**
3. Type your domain → **Add**
4. Vercel gives you DNS records to add — go to your domain registrar's DNS settings and add them
5. Wait 5–30 minutes for DNS to propagate
6. Your site is live on your custom domain with free HTTPS

---

## PART 5 — Update Content for Minus One

All content is in one file: **`lib/constants.ts`**

### Change Rates

```typescript
export const STATIONS: Station[] = [
  // Change ratePerHour to update pricing
  { id: "pool-1", ..., ratePerHour: 120, rateUnit: "per game", ... },
  { id: "ps5-1",  ..., ratePerHour: 100, rateUnit: "per hour", ... },
  // etc.
];
```

### Change Opening Hours / Time Slots

```typescript
export const TIME_SLOTS = [
  "10:00 AM", "11:00 AM", "12:00 PM", ...  // add or remove slots here
];
```

### Change Cafe Info (Address, Phone, Instagram)

```typescript
export const CAFE_INFO = {
  name: "Minus One",
  phone: "+91 91489 49126",       // ← update this
  address: "MP Nagar Zone 2...",  // ← update this
  instagram: "https://www.instagram.com/minus.one.bhopal/",
  hours: "10:00 AM – 11:00 PM",
  daysOpen: "Monday – Sunday",
};
```

### Add or Remove Games

```typescript
export const PS5_GAMES: GameItem[] = [
  { title: "EA FC 25", genre: "Sports" },
  { title: "God of War Ragnarök", genre: "Action" },
  // Add new games here
];
```

After any change → save the file → Vercel auto-deploys within 1–2 minutes (since it's watching your GitHub repo).

---

## PART 6 — How the Booking System Works

```
Customer visits website
        ↓
Picks station + date + duration
        ↓
Website queries Firestore:
  "Are there any bookings for this station on this date?"
        ↓
Firestore returns existing bookings
        ↓
Website calculates slot conflicts and greys out taken slots
        ↓
Customer picks an available slot + enters name & phone
        ↓
Website shows price: ₹X (calculated from rate × duration)
        ↓
Customer clicks "Confirm Booking"
        ↓
        ├─→ Firestore: saves booking document
        └─→ Telegram: sends notification to your group

New customer visits → sees that slot as unavailable ✅
```

**Telegram notification format:**
```
🎮 NEW BOOKING — MINUS ONE

📌 Station: PS5 Station 1
👤 Name: Rahul Sharma
📞 Phone: +91 98765 43210
📅 Date: 2024-12-15
⏰ Time: 05:00 PM
⏱️ Duration: 2 hour(s)
💰 Amount: ₹200

Booked via website ✅
```

---

## PART 7 — Viewing & Managing Bookings

### View all bookings in Firebase

1. Go to **https://console.firebase.google.com**
2. Select your project → **Firestore Database**
3. Click the **`bookings`** collection
4. All bookings are listed here with full details

### Export bookings (manual)

Firebase Console doesn't have a built-in CSV export for free tier, but you can:
- Read them directly in the console
- Or ask to add an admin dashboard page to the website later

### Cancel a booking (manual)

If a customer calls to cancel:
1. Firebase Console → Firestore → `bookings` collection
2. Find their booking by name/date
3. Click the booking document → Click the **delete icon (🗑️)**
4. The slot becomes available again automatically

---

## Firebase Free Tier Limits

| Operation | Free Limit | Your Estimated Usage |
|-----------|-----------|---------------------|
| Reads/day | 50,000 | ~200 (checking slots) |
| Writes/day | 20,000 | ~30 (new bookings) |
| Storage | 1 GB | <1 MB |
| Network | 10 GB/month | Negligible |

**Bottom line:** You'd need to be doing 500+ bookings per day to approach limits. You're safe.

---

## Troubleshooting

**Slots not showing as booked after a booking is made**
- Check Firebase Console → Firestore → `bookings` — is the document there?
- If not, check browser console (F12) for JavaScript errors
- Usually means Firebase env vars are wrong — double-check `.env.local`

**Telegram notification not arriving**
- Verify the bot is an admin of the group
- Test the bot manually with the URL from Step 2.4
- Check that `NEXT_PUBLIC_TELEGRAM_CHAT_ID` has the minus sign (e.g. `-1001234567890`)
- Check that `NEXT_PUBLIC_TELEGRAM_BOT_TOKEN` has no extra spaces

**"FirebaseError: Missing or insufficient permissions"**
- Your Firestore security rules aren't saved correctly
- Go back to Step 1.3 and re-publish the rules

**Site shows old version after updating**
- Vercel auto-deploys when you push to GitHub
- Run `git add . && git commit -m "update" && git push` after any changes

**White screen / build error on Vercel**
- Go to Vercel → your project → **Deployments** → click the failed deploy → read the error log
- Usually a missing env variable

---

## Quick Reference Card

| What | Where |
|------|-------|
| Firebase Console | https://console.firebase.google.com |
| Vercel Dashboard | https://vercel.com/dashboard |
| All bookings DB | Firebase → Firestore → `bookings` collection |
| Update rates/games | `lib/constants.ts` |
| Update env vars on Vercel | Vercel → Project → Settings → Environment Variables |
| Redeploy after env change | Vercel → Deployments → click "..." → Redeploy |
| Telegram bot settings | Message @BotFather on Telegram |


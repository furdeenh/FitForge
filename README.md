# FitForge 🏋️

Gamified fitness app MVP — Next.js 14 frontend with mock data.

---

## Quick Start (VS Code)

### Prerequisites
- Node.js 18+ → https://nodejs.org
- VS Code → https://code.visualstudio.com

### Steps

1. **Open the project in VS Code**
   ```
   File → Open Folder → select the fitforge folder
   ```

2. **Open the terminal in VS Code**
   ```
   View → Terminal  (or Ctrl+` / Cmd+`)
   ```

3. **Install dependencies**
   ```bash
   npm install
   ```

4. **Start the dev server**
   ```bash
   npm run dev
   ```

5. **Open in browser**
   ```
   http://localhost:3000
   ```

That's it. The app runs in your browser. On desktop it renders in a centered 390px mobile frame so it feels like a phone.

---

## Viewing as a Mobile App (Recommended)

### Option A — Chrome DevTools Mobile Emulator (easiest)
1. Open `http://localhost:3000` in Chrome
2. Press `F12` to open DevTools
3. Click the phone/tablet icon (Toggle Device Toolbar) or press `Ctrl+Shift+M` / `Cmd+Shift+M`
4. Select **iPhone 14 Pro** from the device dropdown
5. Refresh the page

### Option B — Expo / React Native (future native app)
This MVP is Next.js (web). To convert to a true native app later, you'd use:
- **Expo** with React Native
- Or **Capacitor** to wrap this Next.js app

For now, the Chrome emulator gives the full mobile experience.

---

## Pages & Navigation

| URL | Screen |
|-----|--------|
| `/` | Landing page |
| `/dashboard` | Home dashboard |
| `/avatar` | Avatar & stats |
| `/workout` | Log a workout |
| `/feed` | Activity feed |
| `/leaderboard` | Rankings |
| `/challenges` | Friend challenges |
| `/battle` | Battle result |
| `/profile` | Profile & settings |

Navigate using the bottom tab bar, or type the URL directly.

---

## Project Structure

```
fitforge/
├── app/
│   ├── layout.tsx          # Root layout + bottom nav
│   ├── globals.css         # Global styles + animations
│   ├── page.tsx            # Landing page
│   ├── dashboard/page.tsx
│   ├── avatar/page.tsx
│   ├── workout/page.tsx
│   ├── feed/page.tsx
│   ├── leaderboard/page.tsx
│   ├── challenges/page.tsx
│   ├── battle/page.tsx
│   └── profile/page.tsx
│
├── components/
│   ├── layout/
│   │   └── BottomNav.tsx   # Mobile tab bar
│   └── ui/
│       ├── StatBar.tsx     # Animated stat progress bar
│       ├── XpBar.tsx       # XP progress bar with shimmer
│       ├── Badge.tsx       # Colored pill badges
│       └── Card.tsx        # Card container
│
└── lib/
    ├── types.ts            # TypeScript types
    ├── mockData.ts         # All mock data
    └── statLogic.ts        # XP + stat calculations
```

---

## Customising Mock Data

Edit `lib/mockData.ts` to change:
- `currentUser` — your profile, level, stats, streak
- `activityFeed` — friend activities shown in feed
- `leaderboard` — ranking entries
- `challenges` — active challenge cards
- `battleResult` — the battle result screen data

---

## Next Steps (after MVP)

1. **Auth** — Add Supabase Auth (`@supabase/supabase-js`)
2. **Database** — Replace mock data with Supabase PostgreSQL queries
3. **Backend** — Add FastAPI on Render for workout processing
4. **Avatar** — Integrate Ready Player Me (`https://readyplayer.me`)
5. **Deploy** — `vercel deploy` from the project root

---

## Recommended VS Code Extensions

- **ES7 React Snippets** — faster component writing
- **Tailwind CSS IntelliSense** — autocomplete for Tailwind classes
- **Prettier** — code formatting
- **TypeScript Error Lens** — inline TS errors

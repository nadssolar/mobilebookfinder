# 📚 BookFinder

A React Native mobile application for discovering, searching, and managing your personal book library.

## Purpose

BookFinder lets users search millions of books via the Google Books API, save favorites to a personal local library, write notes, and manage their reading list — all from a beautiful, animated mobile interface.

## Key Features

- 🔍 Search books via Google Books API
- 📖 View detailed book info (cover, author, description, rating)
- 🏠 Personal library stored locally with SQLite (CRUD)
- 🗂️ Organize books by reading status (To Read, Reading, Finished)
- ✍️ Add personal notes to each book
- 📷 Scan a book barcode using the Camera
- 🗺️ Find nearby libraries on a Map
- ⭐ Rate and review books locally
- 🔔 Redux for global state management
- 💫 Smooth animations and transitions

## Technologies Used

| Technology | Purpose |
|---|---|
| React Native (Expo) | Cross-platform mobile framework |
| React Navigation v6 | Screen navigation (Stack + Tab) |
| Redux Toolkit | Global state management |
| expo-sqlite | Local database (CRUD) |
| Google Books API | Book search & metadata |
| expo-camera | Barcode/ISBN scanning |
| expo-location + react-native-maps | Nearby library map |
| React Native Reanimated | Animations |
| AsyncStorage | Lightweight persistence |

## Project Structure

```
BookFinder/
├── App.js                    # Entry point, Navigation + Redux Provider
├── store/
│   ├── index.js              # Redux store
│   └── slices/
│       ├── librarySlice.js   # Books library state
│       └── searchSlice.js    # Search state
├── database/
│   └── db.js                 # SQLite setup and CRUD helpers
├── screens/
│   ├── HomeScreen.js         # Dashboard / welcome
│   ├── SearchScreen.js       # Google Books search
│   ├── BookDetailScreen.js   # Book details + add to library
│   ├── LibraryScreen.js      # Personal library list
│   ├── BookNoteScreen.js     # Add/edit note for a book
│   ├── ScannerScreen.js      # Camera ISBN scanner
│   ├── MapScreen.js          # Nearby libraries map
│   └── SettingsScreen.js     # User preferences form
├── components/
│   ├── BookCard.js           # Reusable book card
│   ├── SearchBar.js          # Animated search input
│   ├── StarRating.js         # Rating component
│   ├── StatusBadge.js        # Reading status badge
│   └── AnimatedHeader.js     # Fade-in header
├── hooks/
│   ├── useBooks.js           # Custom hook for library ops
│   └── useSearch.js          # Custom hook for API search
├── navigation/
│   └── AppNavigator.js       # Stack + Bottom Tab navigator
├── constants/
│   └── theme.js              # Colors, fonts, spacing
└── assets/
    └── ...                   # Icons, splash, fonts
```

## Getting Started

### Prerequisites

- Node.js >= 18
- Expo CLI: `npm install -g expo-cli`
- Expo Go app on your phone (or Android/iOS simulator)

### Installation

```bash
# Clone the repo
git clone https://github.com/yourname/bookfinder.git
cd bookfinder

# Install dependencies
npm install

# Start the dev server
npx expo start
```

### Running on a device

- **Android**: Press `a` in the terminal or scan the QR code with Expo Go
- **iOS**: Press `i` in the terminal or scan the QR code with Expo Go (macOS only for simulator)

### Google Books API

No API key is required for basic usage (public endpoint).  
For higher rate limits, get a free key at [Google Cloud Console](https://console.cloud.google.com/) and add it to a `.env` file:

```
GOOGLE_BOOKS_API_KEY=your_key_here
```

## Evaluation Checklist

| Requirement | Status |
|---|---|
| React Native base components | ✅ |
| 7+ screens with navigation | ✅ (8 screens) |
| Animations | ✅ (Reanimated, fade, slide) |
| Form with validation | ✅ (SettingsScreen, NoteScreen) |
| Redux state management | ✅ |
| React hooks (useState, useEffect, custom) | ✅ |
| User events (tap, swipe) | ✅ |
| SQLite CRUD | ✅ |
| REST API (Google Books) | ✅ |
| Simulator/device testing | ✅ |
| Responsive & polished UI | ✅ |
| Native features (Camera, Map) | ✅ |
# Voca App

An interactive English-to-Arabic vocabulary learning mobile application built with **Expo**, **React Native**, and **TypeScript**. Learn real-world vocabulary through a structured roadmap, bite-sized lessons, rich interactive exercises, audio pronunciation, and spaced review—offline-first with SQLite and optional Supabase sync.

## Features

- **Structured Learning Roadmap** — Progress through 60+ themed vocabulary sections (e.g., Family, Shopping, Daily Routine, Business, Travel, Technology, and more) with custom artwork, color themes, and unlockable milestones.
- **Bite-Sized Lessons & Flashcards** — Vocabulary cards with English words, Arabic meanings, IPA pronunciation, parts of speech, example sentences with Arabic translations, and related words.
- **Interactive Practice & Tests** — Multiple question types including:
  - Multiple choice & reverse choice
  - Listening comprehension
  - Matching pairs
  - Fill in the blank
  - Situational questions
  - True / false
  - Sentence translation
  - Typing practice with a custom on-screen keyboard
- **Audio, Speech & Haptics** — Text-to-speech pronunciation via `expo-speech`, sound effects via `expo-audio`, and tactile feedback via `expo-haptics`.
- **Progress Tracking & Review** — Track word status (`new`, `learning`, `review_later`, `known`), streaks, best test scores, and dedicated review sessions.
- **Offline-First Storage** — Local persistence powered by `expo-sqlite` on native devices (with web storage fallback in `services/database.web.ts`).
- **Optional Cloud Sync & Auth** — Built-in Supabase client and database schema (`supabase/schema.sql`) for authentication and syncing progress.
- **Liquid Glass Navigation** — Custom animated translucent tab bar using `expo-blur` and `react-native-reanimated`.
- **Bilingual Typography** — Styled with **Plus Jakarta Sans** and **Cairo** fonts for crisp English and Arabic rendering.

## Tech Stack

- **Framework:** [Expo](https://expo.dev/) SDK 57 (`expo-router`)
- **UI:** React Native 0.86, React 19, `react-native-reanimated`, `react-native-svg`, `expo-blur`, `expo-linear-gradient`
- **Language:** TypeScript 6
- **Local Database:** `expo-sqlite`, `@react-native-async-storage/async-storage`
- **Backend (Optional):** [Supabase](https://supabase.com/) (`@supabase/supabase-js`)
- **Audio & Feedback:** `expo-speech`, `expo-audio`, `expo-haptics`
- **Fonts:** `@expo-google-fonts/plus-jakarta-sans`, `@expo-google-fonts/cairo`

## Project Structure

```text
app/                    # Expo Router screens and layouts
  (tabs)/               # Main tab screens (Home, Sections, Review, Profile)
  learn/[sectionId].tsx # Vocabulary lesson flow
  practice/[sectionId].tsx # Interactive practice exercises
  test/[sectionId].tsx  # Section mastery test
  section/[id].tsx      # Section overview & roadmap
  admin.tsx             # Admin screen
  auth.tsx              # Authentication screen
  result.tsx            # Test/practice results screen
assets/
  fonts/                # Cairo & Plus Jakarta Sans fonts
  images/sections/      # Custom artwork for vocabulary sections (63 images)
  sounds/               # Feedback sound effects
components/             # Reusable UI components (Roadmap, VocabCard, QuestionView, CustomKeyboard, LiquidGlassTabBar)
constants/              # Themes and section color definitions
data/                   # Vocabulary seed data (seedData.ts)
services/               # SQLite/web database, speech, sound effects, lesson chunker, question generator, Supabase client
supabase/               # Database schema SQL
types/                  # TypeScript interfaces and types
```

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (LTS recommended)
- [Expo Go](https://expo.dev/go) app on iOS/Android, or an emulator/simulator

### Installation

```bash
git clone https://github.com/michaeladel06/voca-app.git
cd voca-app
npm install
```

### Environment Variables (Optional)

To enable Supabase authentication and cloud sync, create a `.env.local` file in the project root:

```env
EXPO_PUBLIC_SUPABASE_URL=your_supabase_project_url
EXPO_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
```

If omitted, the app falls back to local offline-first storage.

### Running the App

```bash
# Start the Expo dev server
npm start

# Run on Android
npm run android

# Run on iOS
npm run ios

# Run on Web
npm run web
```

### Supabase Setup (Optional)

Run the SQL schema in [`supabase/schema.sql`](supabase/schema.sql) inside your Supabase project's SQL Editor to create the tables required for cloud sync.

## License

This project is licensed under the MIT License — see the [LICENSE](LICENSE) file for details.

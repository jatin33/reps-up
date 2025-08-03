# RepsUp - Your Workout Tracking Companion

## Project Overview

RepsUp is a Progressive Web App (PWA) designed to provide a low-friction entry point for tracking workouts, with powerful visualization tools and a clear path for users to own and control their data. It aims to solve the common pain points of high-friction logging, lack of robust data visualization, and data being locked into proprietary platforms.

## Goals

*   **Lower the barrier to entry and maximize user adoption:** Effortless onboarding without mandatory login.
*   **Empower users with data control and build trust:** Transparent data storage options (local vs. cloud), data portability (download), and secure cloud storage.
*   **Provide a foundation for personalized fitness guidance:** Lay groundwork for future GenAI features.

## Features (MVP - Phase 1 & 2)

### Phase 1: Core Workout Logging (No-Login Flow)
*   **Effortless Onboarding**: Users can start tracking immediately with minimal input (just their name).
*   **Local Data Storage**: Robust data persistence using IndexedDB.
*   **Workout Creation & Entry**: Intuitive features for adding workouts, exercises, sets (weight/reps), and optional duration.
*   **Data Persistence**: Automatic loading and saving of local workout data.

### Phase 2: Data Visualization Dashboard
*   **Dashboard View**: High-level summary of recent workouts, total workouts, total volume, most frequent exercise, and weight.
*   **Progress Visualization**: Customizable charts for each exercise, including total volume and 1RM estimates using Chart.js.
*   **Data Export**: Functionality to download local data in JSON format, ensuring user data ownership.

## Technologies Used

*   **Frontend**: React
*   **Styling**: Tailwind CSS v4 (using native `@theme` approach)
*   **Charting**: Chart.js
*   **Local Database**: IndexedDB
*   **Testing**: Playwright (for End-to-End tests - future)
*   **Backend (Future)**: Supabase (PostgreSQL, Authentication, Payment Gateway)
*   **Future AI Integration**: GenAI service (e.g., OpenAI, PaLM API)

## Design System

RepsUp utilizes a custom design system implemented with Tailwind CSS v4's native `@theme` directives, ensuring a consistent and minimalist dark theme experience. The design tokens are derived from `design.json`.

**Key Design Tokens Available as Utility Classes:**
*   **Colors**: `bg-primary`, `bg-bg-secondary`, `text-white`, `text-gray-400`, `border-gray-500`, `bg-success`, etc.
*   **Typography**: `text-h1`, `font-bold`, `text-small`, `font-medium`, etc.
*   **Spacing**: `p-m`, `gap-xs`, `py-xl`, `mx-auto`, etc.
*   **Borders & Shadows**: `rounded-card`, `shadow-soft`, etc.

## Data Schema (Local Storage)

The local data is structured to support comprehensive workout tracking, including strength and cardio exercises, custom user exercises, and detailed set information.

```json
{
  "user": {
    "id": "clint_local_id_12345",
    "name": "Cline",
    "createdAt": "2025-08-03T18:00:00Z",
    "lastLoggedIn": "2025-08-03T18:00:00Z",
    "dataOwner": "local",
    "customExercises": [
      {
        "id": "custom_ex_uuid_1",
        "name": "Custom Cable Fly",
        "type": "strength",
        "targetMuscles": ["chest", "shoulders"],
        "videoUrl": "https://youtube.com/watch?v=custom_cable_fly_video_url"
      }
    ]
  },
  "workouts": [
    {
      "id": "workout_session_uuid_1",
      "date": "2025-08-01T15:30:00Z",
      "name": "Upper Body Strength",
      "notes": "Focused on increasing bench press weight.",
      "totalDurationMinutes": 60,
      "exercises": [
        {
          "id": "exercise_log_uuid_1_1",
          "exerciseName": "Barbell Bench Press",
          "exerciseType": "strength",
          "targetMuscles": ["chest", "triceps", "shoulders"],
          "videoUrl": "https://youtube.com/watch?v=barbell_bench_press_video",
          "sets": [
            {
              "setNumber": 1,
              "weightKg": 100,
              "reps": 10,
              "durationSeconds": null,
              "notes": null
            }
          ]
        },
        {
          "id": "exercise_log_uuid_1_2",
          "exerciseName": "Treadmill Run",
          "exerciseType": "cardio",
          "targetMuscles": ["hamstrings", "quadriceps", "calves"],
          "videoUrl": null,
          "sets": [
            {
              "setNumber": 1,
              "weightKg": null,
              "reps": null,
              "durationSeconds": 1200,
              "notes": "Warm-up"
            }
          ]
        }
      ]
    }
  ]
}
```

## Development Setup

To get started with RepsUp locally:

1.  **Clone the repository:**
    ```bash
    git clone [repository-url]
    cd reps-up
    ```
2.  **Install dependencies:**
    ```bash
    npm install
    ```
3.  **Start the development server:**
    ```bash
    npm run dev
    ```
    The application will be available at `http://localhost:5174/` (or another available port).

## Project Status

**MAJOR MILESTONE COMPLETED**: Tailwind CSS v4 setup successfully implemented and working. The project is now ready to begin MVP feature implementation.

**Next Steps:**
1.  Implement IndexedDB for local data storage based on the defined schema.
2.  Develop the user onboarding flow (name input, local data banner).
3.  Implement workout creation and entry features.
4.  Develop the data visualization dashboard using Chart.js.
5.  Implement data export functionality.

## Contributing

Contributions are welcome! Please refer to the `CONTRIBUTING.md` (to be created) for guidelines.

## License

[Specify your project's license here, e.g., MIT License]

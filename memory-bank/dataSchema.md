# Data Schema: RepsUp Local Storage

## Overview

This document defines the IndexedDB schema for local data storage in RepsUp. The schema supports both strength and cardio exercises, custom user exercises, and comprehensive workout tracking.

## Schema Structure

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

## Data Models

### User Model
- **id**: Unique local identifier for the user
- **name**: User's display name (collected during onboarding)
- **createdAt**: Timestamp of user creation
- **lastLoggedIn**: Timestamp of last app usage
- **dataOwner**: "local" (for future cloud sync differentiation)
- **customExercises**: Array of user-created exercises

### Custom Exercise Model
- **id**: Unique identifier for the custom exercise
- **name**: Exercise name
- **type**: "strength" or "cardio"
- **targetMuscles**: Array of muscle groups
- **videoUrl**: Optional instructional video URL

### Workout Model
- **id**: Unique identifier for the workout session
- **date**: ISO timestamp of workout
- **name**: User-defined workout name
- **notes**: Optional workout notes
- **totalDurationMinutes**: Total workout duration
- **exercises**: Array of exercises performed

### Exercise Log Model
- **id**: Unique identifier for the exercise within the workout
- **exerciseName**: Name of the exercise performed
- **exerciseType**: "strength" or "cardio"
- **targetMuscles**: Array of muscle groups
- **videoUrl**: Optional instructional video URL
- **sets**: Array of sets performed

### Set Model
- **setNumber**: Sequential set number (1, 2, 3...)
- **weightKg**: Weight used (null for cardio)
- **reps**: Number of repetitions (null for cardio)
- **durationSeconds**: Duration in seconds (null for strength)
- **notes**: Optional set-specific notes

## Implementation Notes

### IndexedDB Structure
- **Object Store 1**: `users` - Single user record
- **Object Store 2**: `workouts` - Multiple workout records
- **Object Store 3**: `exercises` - Master exercise list (predefined)

### Key Design Decisions
1. **Flexible Set Model**: Supports both strength (weight/reps) and cardio (duration) exercises
2. **Custom Exercises**: Users can add custom exercises to the master list
3. **Rich Metadata**: Tracks target muscles and video URLs for exercise guidance
4. **Timestamped Records**: All records include creation timestamps for progression tracking
5. **Optional Fields**: Notes and video URLs are optional for user convenience

### Data Aggregation Opportunities
- Total volume calculation: `sum(weight × reps)` across all sets
- 1RM estimation: Using formulas like Brzycki or Epley
- Workout frequency: Count of workouts per time period
- Muscle group targeting: Analysis of targeted muscles over time
- Progress tracking: Weight/reps progression for specific exercises

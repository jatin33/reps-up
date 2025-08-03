### Product Requirements Document (PRD)

**Product Name:** [Your App Name - e.g., LiftLog, GymTrack, RepsUp]

**Version:** 1.0 (MVP)

**Author:** [Your Name]

**Date:** August 3, 2025

---

#### 1. Problem Statement

Logging exercise details and tracking progress over time is often a high-friction process. Existing solutions either require mandatory logins, are cumbersome to use, or lack robust data visualization. Furthermore, users are often disconnected from their data, which is locked into proprietary platforms. This app solves this problem by providing a low-friction entry point for tracking workouts, with powerful visualization tools and a clear path for users to own and control their data, whether stored locally or securely in the cloud.

#### 2. Goals & Objectives

**Goals:**

1.  **Lower the barrier to entry and maximize user adoption:** Create an effortless onboarding experience that allows users to start tracking their workouts immediately without the friction of a mandatory login or account creation.
2.  **Empower users with data control and build trust:** Provide clear and persistent communication about data storage (local vs. cloud) and offer users transparent options for data portability (downloading their data) and secure, cross-device cloud storage.
3.  **Provide a foundation for personalized fitness guidance:** While the full GenAI feature is a future extension, this MVP will lay the groundwork for a personalized fitness companion.

**Objectives (KPIs):**

1.  **Increase daily active users (DAU):** Achieve a 20% increase in DAU within the first three months of launch.
2.  **Drive conversion to cloud storage:** Convert at least 5% of all users who have logged 5 or more workouts to the paid cloud storage option within the first six months.
3.  **Encourage data ownership:** Track the number of users who download their data, aiming for 10% of total users within the first year.

#### 3. Target Audience

* **Who they are:** Individuals across all fitness levels who are actively engaged in strength training and/or other forms of exercise.
* **Motivations:**
    * **Strength Gain:** Focused on progressive overload and seeing tangible improvements.
    * **Muscle Growth (Hypertrophy):** Committed to building muscle size and consistency.
    * **General Health & Weight Loss:** Using strength training as part of a broader health plan.
* **Current Habits & Pain Points:** These users may be tracking their workouts via pen and paper, notes apps, or have been frustrated by other complex fitness apps. They value simplicity, clear progress visualization, and control over their personal data.

#### 4. Features and Functionality

This PRD covers the Minimum Viable Product (MVP) features.

##### 4.1. Core Feature: Workout Logging (No-Login Flow)

This is the primary functionality designed for immediate user value and low friction.

* **User Onboarding:**
    * Upon first landing on the app, a single input field will ask for the user's name.
    * A prominent, non-intrusive banner will communicate that data is stored locally on the device and can be lost.
    * After logging their third workout, a targeted popup will appear, explaining the benefits of cloud storage and prompting the user to upgrade.
* **Workout Creation & Entry:**
    * Users can select from a pre-populated "master list" of common exercises (e.g., Barbell Bench Press, Dumbbell Bench Press, Push-ups). The master list can be updated in the future.
    * Users can add custom exercises that are not in the master list.
    * For each exercise, users can add multiple sets, each with its own weight and rep count (e.g., Set 1: 10 reps @ 100kg, Set 2: 8 reps @ 110kg).
    * A field for an optional duration will be available for cardio or timed exercises.
* **Data Persistence:** When a user returns to the app on the same device, their local data will be automatically loaded, and they will be greeted by their name.

##### 4.2. Data Visualization Dashboard

This feature provides users with meaningful insights into their progress.

* **Dashboard View:** The main dashboard will be a mix of a simple list of recent workouts and a high-level summary of total progress.
* **Progress Visualization:** For each exercise, users can view a customizable chart that visualizes progress over time.
    * Users can "slice" the data across multiple dimensions:
        * Number of reps (increase/decrease)
        * Weight (increase/decrease)
        * Sets (increase/decrease)
    * Users can configure the time period for the visualization (daily, weekly, monthly, quarterly).
* **Data Export:** A button will be available for users to download all of their local workout data in a structured JSON format.

##### 4.3. Premium Feature: Cloud Sync

This is the core monetization feature, built on top of the no-login flow.

* **User Account Creation:** Users will be able to log in using Google or other social authentication providers.
* **Data Migration:** Once a user logs in, their locally stored data will be seamlessly migrated and synced to their new cloud account.
* **Cross-Device Access:** All workout logs and custom exercises will be accessible across any device where the user is logged in.
* **Pricing:** The service will have a clear pricing model (e.g., a subscription fee of `$X` per year).

#### 5. User Stories

1.  **As a new user**, I want to start logging my workout immediately, so that I can experience the app's value without the friction of creating an account.
2.  **As a gym-goer**, I want to be able to add multiple sets with different weights and reps for the same exercise, so that I can accurately track my progressive overload.
3.  **As a returning user**, I want my local data to be automatically loaded, so that I can continue my workout session without re-entering my details.
4.  **As a data-conscious user**, I want to be able to download all of my workout data in a usable format, so that I have full control and ownership of my fitness journey.
5.  **As an intermediate lifter**, I want to see a configurable chart of my progress, so that I can visualize my strength gains over time.

#### 6. Technical Requirements

* **Front End:** React
    * Must be a Progressive Web App (PWA), offering a mobile-responsive experience and offline capabilities.
    * Local data storage will be handled via browser technologies (e.g., `localStorage`, `IndexedDB`).
* **Back End:** Supabase
    * Will be used for user authentication (social logins).
    * Will provide the managed PostgreSQL database for cloud-synced user data.
    * Will be used for handling a payment gateway for the cloud storage subscription.
* **Future Extension (Phase 2):** GenAI-Powered Workout Plan
    * This feature will use a separate, paid in-app purchase model.
    * It will leverage a GenAI service (e.g., OpenAI, PaLM API) to generate personalized workout plans based on user input.
    * The generated plan will be a structured template that users can load into their daily workout logs.
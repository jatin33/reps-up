# System Patterns: RepsUp

## System Architecture

The RepsUp application will follow a client-side heavy architecture for its MVP, with a clear separation between the React frontend and the Supabase backend for future cloud features.

*   **Frontend:** React (PWA)
    *   Handles all UI rendering and user interactions.
    *   Manages local data storage using IndexedDB.
    *   Performs client-side data aggregation and visualization.
    *   Communicates with Supabase for authentication and cloud data sync (in later phases).
*   **Backend (Future):** Supabase
    *   Provides user authentication (social logins).
    *   Managed PostgreSQL database for cloud-synced user data.
    *   Handles payment gateway integration for subscriptions.

## Key Technical Decisions

*   **Frontend Framework:** React for its component-based structure and ecosystem.
*   **Local Data Storage:** IndexedDB for robust, structured local data persistence.
*   **Styling:** Tailwind CSS for utility-first styling, adhering to the `design.json` specifications.
*   **Charting:** Chart.js for data visualization due to its flexibility and React integration.
*   **Testing:** Playwright for end-to-end testing to ensure full application flow correctness.
*   **Backend (Future):** Supabase for its integrated authentication, database, and real-time capabilities, simplifying backend development.

## Design Patterns in Use

*   **Component-Based Architecture:** React components for modular and reusable UI elements.
*   **State Management:** React's built-in state management (useState, useContext) or a lightweight library will be used for managing application state.
*   **Data Layer Abstraction:** A clear separation between UI components and data access logic (e.g., IndexedDB operations, future Supabase API calls).

## Component Relationships

*   **App Component:** Root component, handles routing and overall layout.
*   **Onboarding Component:** Manages initial name input and local data banner.
*   **Workout Logging Components:** Forms and lists for creating workouts, adding exercises, and managing sets.
*   **Dashboard Components:** Displays summary metrics and integrates charting components.
*   **Chart Components:** Reusable components for visualizing exercise progress.
*   **Data Service/Hook:** Abstraction layer for IndexedDB operations and data transformations.

## Critical Implementation Paths

1.  **User Onboarding Flow:** Seamless name input and local data persistence.
2.  **Workout Creation & Logging:** Efficient and intuitive entry of exercises, sets, weights, and reps.
3.  **Data Persistence & Retrieval:** Reliable storage and loading of local workout data.
4.  **Progress Charting:** Accurate data aggregation and visualization using Chart.js.
5.  **Data Export:** Correctly formatting and downloading local data as JSON.

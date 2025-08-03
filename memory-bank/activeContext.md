# Active Context: RepsUp

## Current Work Focus

**TRANSITION TO IMPLEMENTATION PHASE**: Tailwind CSS v4 setup is complete. Now transitioning to implement the MVP features for RepsUp application, specifically Phase 1 (Core Workout Logging - No-Login Flow) and Phase 2 (Data Visualization Dashboard).

## Recent Changes

*   ✅ **Completed Tailwind CSS v4 Migration**: Successfully converted from legacy config approach to native `@theme` approach
*   ✅ **Removed tailwind.config.js**: File deleted as it's not needed in v4
*   ✅ **Implemented Design System**: All utilities working - colors, typography, spacing, shadows based on `design.json`
*   ✅ **Development Server**: Running on `http://localhost:5174/` with working design system demo
*   ✅ **Resolved Styling Issues**: All Tailwind utilities now generating and applying correctly
*   ✅ **Added Data Schema**: Created `memory-bank/dataSchema.md` with complete IndexedDB schema for local data storage
*   ✅ **Added Data Schema**: Created `memory-bank/dataSchema.md` with complete IndexedDB schema for local data storage

## Next Steps

1.  ✅ ~~Create `progress.md` with initial status~~ - COMPLETED
2.  ✅ ~~Set up the React project with PWA capabilities and Tailwind CSS~~ - COMPLETED
3.  **NEXT**: Implement IndexedDB for local data storage based on the defined schema
4.  **NEXT**: Develop the user onboarding flow (name input, local data banner)
5.  **NEXT**: Implement workout creation and entry features
6.  **NEXT**: Develop the data visualization dashboard using Chart.js
7.  **NEXT**: Implement data export functionality
8.  **FUTURE**: Set up Playwright for end-to-end testing

## Active Decisions and Considerations

*   ✅ **Styling Resolved**: Tailwind CSS v4 with native `@theme` approach, fully adhering to `design.json`
*   **Local Storage:** IndexedDB is chosen for robust local data storage
*   **Master Exercise List:** Initially static JSON, with future consideration for a remote source
*   **Charting:** Chart.js is the chosen library
*   **Data Aggregation:** Client-side calculations for total volume and 1RM estimates are required
*   **Dashboard Metrics:** Total workouts, total volume, most frequent exercise, and weight will be displayed
*   **Error Handling:** Toasts will be used for UI feedback
*   **Testing:** Playwright for end-to-end tests

## Important Patterns and Preferences

*   **Tailwind v4 Utilities Available**: `bg-primary`, `bg-bg-secondary`, `text-white`, `text-gray-400`, `text-h1`, `font-semibold`, `p-m`, `gap-xs`, `rounded-card`, `shadow-soft`
*   **Component Development**: Use utility classes over custom CSS classes
*   **State Management**: Start with React built-in state (useState/useContext)

## Learnings and Project Insights

*   The project prioritizes a low-friction user experience, starting with no mandatory login
*   Data ownership and control are key product differentiators
*   The design system (`design.json`) provides a clear guide for consistent UI/UX
*   **Tailwind v4 Insight**: Native `@theme` approach is more maintainable than config files
*   **Performance Benefit**: v4 only generates utilities that are actually used

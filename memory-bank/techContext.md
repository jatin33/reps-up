# Tech Context: RepsUp

## Technologies Used

*   **Frontend:** React
*   **Styling:** Tailwind CSS
*   **Charting:** Chart.js
*   **Local Database:** IndexedDB
*   **Testing:** Playwright (for End-to-End tests)
*   **Backend (Future):** Supabase (PostgreSQL, Authentication, Payment Gateway)
*   **Future AI Integration:** GenAI service (e.g., OpenAI, PaLM API)

## Development Setup

*   **Project Initialization:** `create-react-app` with PWA template.
*   **Package Manager:** npm (or yarn, user preference).
*   **Environment:** Node.js.

## Technical Constraints

*   **PWA Requirements:** Must function offline and be mobile-responsive.
*   **Local Data Integrity:** Robust handling of IndexedDB for data persistence and retrieval.
*   **Performance:** Application should be performant, especially for data visualization with potentially large datasets.
*   **Security (Future):** Secure handling of user authentication and cloud data with Supabase.

## Dependencies

*   React and its ecosystem (react-dom, etc.).
*   Tailwind CSS and its PostCSS dependencies.
*   Chart.js and react-chartjs-2 (or similar React wrapper).
*   IndexedDB library/wrapper (e.g., `idb` or custom implementation).
*   Playwright for testing.
*   Supabase client libraries (future).

## Tool Usage Patterns

*   **`create-react-app`:** For initial project setup.
*   **`npm` / `yarn`:** For package management and running scripts.
*   **Tailwind CLI / PostCSS:** For building CSS.
*   **Playwright CLI:** For running end-to-end tests.

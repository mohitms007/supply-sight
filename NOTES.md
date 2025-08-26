# Project Notes

## Key Decisions

- **Tech Stack**: Chose React 18 with TypeScript and Vite for fast development, type safety, and modern tooling. Apollo Client was used for GraphQL integration, and Tailwind CSS for rapid, utility-first styling. Recharts was selected for charting due to its simplicity and React integration.
- **Mock GraphQL Server**: Implemented a mock GraphQL server to simulate backend interactions, enabling rapid prototyping and UI development without backend dependencies.
- **Component Structure**: Separated dashboard features into domain-specific components (dashboard, UI, hooks, types, utils) for maintainability and scalability.
- **State Management**: Leveraged Apollo Client's cache for state updates, minimizing the need for additional state management libraries.
- **Business Logic**: Encapsulated status and fill rate calculations in utility functions for clarity and reusability.

## Trade-offs

- **Mock Data Only**: The current implementation uses in-memory mock data, which is not persistent and resets on reload. This was chosen for speed but limits realism.
- **Minimal Error Handling**: Error and loading states are basic; more robust handling (e.g., retries, user feedback) would be needed for production.
- **UI/UX**: Focused on core functionality and responsiveness, but some polish (animations, accessibility, advanced filtering) was deferred.
- **Testing**: Manual testing only; no automated tests (unit/integration) due to time constraints.
- **Pagination**: Simple client-side pagination is used. For large datasets, server-side pagination would be preferable.

## Improvements with More Time

- **Persistent Backend**: Replace the mock server with a real backend (e.g., Node.js/Express + database) for persistent data and authentication.
- **Better UI Feedback and Error handling**: Better UX/UI for error handling, user feedback etc.
- **Automated Testing**: Add unit, integration, and E2E tests for reliability.
- **Advanced Filtering & Sorting**: Implement multi-criteria filtering, sorting, and better search UX.
- **Role-based Access**: Add user roles and permissions for editing and viewing inventory.
- **Performance**: Optimize data fetching, memoization, and virtualization for large datasets.
- **Accessibility**: Improve ARIA roles, keyboard navigation, and color contrast.
- **CI/CD**: Set up continuous integration and deployment pipelines.

---

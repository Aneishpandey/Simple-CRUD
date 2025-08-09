// Step 4: Set up Redux store for state management
// Redux helps us manage application state that needs to be shared between components
import { configureStore } from '@reduxjs/toolkit';
import userState from '../slice/userSlice'

// Configure our Redux store with all the slices (pieces of state)
export const store = configureStore({
  reducer: {
    ui: userState  // UI state like loading, modals, etc.
  },
});

// Export types for TypeScript support
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
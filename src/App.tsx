// Step 9: Update the main App component to bring everything together

import { Provider } from 'react-redux';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { store } from './store/slice/index';
import UserTable from './components/UserTable';
import UserModal from './components/UserModal';

// Create a QueryClient instance for TanStack Query
// This manages all our server state and caching
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      // How long to consider data "fresh" (won't refetch during this time)
      staleTime: 5 * 60 * 1000, // 5 minutes
      // How long to keep unused data in cache
      gcTime: 10 * 60 * 1000,   // 10 minutes (was called cacheTime in v4)
      // Retry failed requests 3 times
      retry: 3,
      // Don't refetch when window regains focus (can be annoying during development)
      refetchOnWindowFocus: false,
    },
  },
});

function App() {
  return (
    // Redux Provider gives all components access to the Redux store
    <Provider store={store}>
      {/* QueryClientProvider gives all components access to TanStack Query */}
      <QueryClientProvider client={queryClient}>
        {/* Main App Layout */}
        <div className="min-h-screen bg-gray-100">
          {/* Header */}
          <header className="bg-white border-b border-gray-200 shadow-sm">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="flex justify-between items-center py-6">
                <div>
                  <h1 className="text-3xl font-bold text-gray-900">User Management</h1>
                  <p className="text-gray-600 mt-1">Manage your users with full CRUD operations</p>
                </div>
                
                {/* Status indicator */}
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                  <span className="text-sm text-gray-600">Connected</span>
                </div>
              </div>
            </div>
          </header>

          {/* Main Content */}
          <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <UserTable />
          </main>

          {/* Modal for Create/Edit - will only show when needed */}
          <UserModal />

          {/* Footer */}
          <footer className="bg-white border-t border-gray-200 mt-12">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
              <p className="text-center text-gray-600 text-sm">
                Built with React, TypeScript, TanStack Query, and Redux Toolkit
              </p>
            </div>
          </footer>
        </div>
      </QueryClientProvider>
    </Provider>
  );
}

export default App;
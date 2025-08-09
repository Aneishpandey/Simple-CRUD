// Step 6: Create custom hooks for data fetching with TanStack Query
// These hooks manage server state and provide easy CRUD operations
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { userApi } from '../services/api';
import { type User  } from '../types/index';

// Query key for caching - TanStack Query uses this to identify our data
const USERS_QUERY_KEY = ['users'];

// Hook to fetch all users
export const useUsers = () => {
  return useQuery({
    queryKey: USERS_QUERY_KEY,
    queryFn: userApi.getUsers,  // Function that fetches the data
    staleTime: 5 * 60 * 1000,   // Data stays fresh for 5 minutes
    gcTime: 10 * 60 * 1000,     // Keep unused data in cache for 10 minutes
  });
};

// Hook to fetch a single user
export const useUser = (id: number) => {
  return useQuery({
    queryKey: ['user', id],
    queryFn: () => userApi.getUser(id),
    enabled: !!id,  // Only run query if id exists
  });
};

// Hook to create a new user
export const useCreateUser = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: userApi.createUser,
    onSuccess: (newUser: User) => {
      // After successful creation, update the cache
      queryClient.setQueryData<User[]>(USERS_QUERY_KEY, (oldUsers) => {
        if (!oldUsers) return [newUser];
        return [...oldUsers, newUser];
      });
      
      // Show success message (we'll implement this later)
      console.log('User created successfully!');
    },
    onError: (error) => {
      console.error('Failed to create user:', error);
    },
  });
};

// Hook to update an existing user
export const useUpdateUser = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: userApi.updateUser,
    onSuccess: (updatedUser: User) => {
      // Update the user in the cache
      queryClient.setQueryData<User[]>(USERS_QUERY_KEY, (oldUsers) => {
        if (!oldUsers) return [updatedUser];
        return oldUsers.map(user => 
          user.id === updatedUser.id ? updatedUser : user
        );
      });
      
      console.log('User updated successfully!');
    },
    onError: (error) => {
      console.error('Failed to update user:', error);
    },
  });
};

// Hook to delete a user
export const useDeleteUser = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: userApi.deleteUser,
    onSuccess: (_, deletedUserId) => {
      // Remove the user from cache
      queryClient.setQueryData<User[]>(USERS_QUERY_KEY, (oldUsers) => {
        if (!oldUsers) return [];
        return oldUsers.filter(user => user.id !== deletedUserId);
      });
      
      console.log('User deleted successfully!');
    },
    onError: (error) => {
      console.error('Failed to delete user:', error);
    },
  });
};
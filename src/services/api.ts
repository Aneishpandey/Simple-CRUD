// Step 2: Create API service functions
// These functions handle all communication with the server
import axios from 'axios';
import { type User, type CreateUserData, type UpdateUserData } from '../types/index';

// Base URL for our API
const API_BASE_URL = 'https://jsonplaceholder.typicode.com';

// Create an axios instance with default configuration
const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// API service object with all CRUD operations
export const userApi = {
  // GET /users - Fetch all users
  getUsers: async (): Promise<User[]> => {
    const response = await apiClient.get<User[]>('/users');
    return response.data;
  },

  // GET /users/:id - Fetch a single user by ID
  getUser: async (id: number): Promise<User> => {
    const response = await apiClient.get<User>(`/users/${id}`);
    return response.data;
  },

  // POST /users - Create a new user
  createUser: async (userData: CreateUserData): Promise<User> => {
    const response = await apiClient.post<User>('/users', userData);
    return response.data;
  },

  // PUT /users/:id - Update an existing user
  updateUser: async (userData: UpdateUserData): Promise<User> => {
    const response = await apiClient.put<User>(`/users/${userData.id}`, userData);
    return response.data;
  },

  // DELETE /users/:id - Delete a user
  deleteUser: async (id: number): Promise<void> => {
    await apiClient.delete(`/users/${id}`);
  },
};
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

// Mock API URL - should be in .env
const API_URL = 'http://localhost:3000/api';

export const login = createAsyncThunk(
  'auth/login',
  async ({ email, password }, { rejectWithValue }) => {
    try {
      // MOCK LOGIN FOR TESTING
      if (password === 'password123') {
        if (email === 'admin@school.com') {
          return { token: 'mock-token', user: { name: 'Super Admin', role: 'admin' } };
        }
        if (email === 'teacher@school.com') {
          return { token: 'mock-token', user: { name: 'Mr. Smith', role: 'teacher' } };
        }
        if (email === 'student@school.com') {
          return { token: 'mock-token', user: { name: 'John Doe', role: 'student' } };
        }
        if (email === 'parent@school.com') {
          return { token: 'mock-token', user: { name: 'Mrs. Doe', role: 'parent' } };
        }
      }
      
      // In a real app, this would call authService.login
      const response = await axios.post(`${API_URL}/auth/login`, { email, password });
      return response.data;
    } catch (error) {
      return rejectWithValue('Invalid credentials (Try admin@school.com / password123)');
    }
  }
);

const initialState = {
  token: null,
  user: null,
  role: null,
  loading: false,
  error: null,
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    logout: (state) => {
      state.token = null;
      state.user = null;
      state.role = null;
      state.error = null;
    },
    clearError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(login.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(login.fulfilled, (state, action) => {
        state.loading = false;
        state.token = action.payload.token;
        state.user = action.payload.user;
        state.role = action.payload.user.role;
      })
      .addCase(login.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const { logout, clearError } = authSlice.actions;
export default authSlice.reducer;

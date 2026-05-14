import { createAsyncThunk } from '@reduxjs/toolkit';
import studentService from '../../services/studentService';

export const fetchStudents = createAsyncThunk(
  'student/fetchStudents',
  async (params, { rejectWithValue }) => {
    try {
      const response = await studentService.getStudents(params);
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch students');
    }
  }
);

export const addStudent = createAsyncThunk(
  'student/addStudent',
  async (data, { rejectWithValue }) => {
    try {
      const response = await studentService.createStudent(data);
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to add student');
    }
  }
);

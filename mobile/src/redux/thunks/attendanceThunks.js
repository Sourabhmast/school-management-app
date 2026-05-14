import { createAsyncThunk } from '@reduxjs/toolkit';
import attendanceService from '../../services/attendanceService';

export const fetchAttendance = createAsyncThunk(
  'attendance/fetchAttendance',
  async (params, { rejectWithValue }) => {
    try {
      const response = await attendanceService.getAttendance(params);
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch attendance');
    }
  }
);

export const markAttendance = createAsyncThunk(
  'attendance/markAttendance',
  async (data, { rejectWithValue }) => {
    try {
      const response = await attendanceService.markAttendance(data);
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to mark attendance');
    }
  }
);

import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import feeService from '../../services/feeService';

export const fetchFeeStatus = createAsyncThunk(
  'fee/fetchFeeStatus',
  async (studentId, { rejectWithValue }) => {
    try {
      const response = await feeService.getStudentFeeStatus(studentId);
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch fee status');
    }
  }
);

const initialState = {
  status: null,
  history: [],
  loading: false,
  error: null,
};

const feeSlice = createSlice({
  name: 'fee',
  initialState,
  reducers: {
    clearFeeData: (state) => {
      state.status = null;
      state.history = [];
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchFeeStatus.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchFeeStatus.fulfilled, (state, action) => {
        state.loading = false;
        state.status = action.payload;
      })
      .addCase(fetchFeeStatus.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const { clearFeeData } = feeSlice.actions;
export default feeSlice.reducer;

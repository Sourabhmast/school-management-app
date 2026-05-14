import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import communicationService from '../../services/communicationService';

export const fetchNotices = createAsyncThunk(
  'notification/fetchNotices',
  async (params, { rejectWithValue }) => {
    try {
      const response = await communicationService.getNotices(params);
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch notices');
    }
  }
);

const initialState = {
  notices: [],
  loading: false,
  error: null,
};

const notificationSlice = createSlice({
  name: 'notification',
  initialState,
  reducers: {
    addNotice: (state, action) => {
      state.notices.unshift(action.payload);
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchNotices.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchNotices.fulfilled, (state, action) => {
        state.loading = false;
        state.notices = action.payload;
      })
      .addCase(fetchNotices.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const { addNotice } = notificationSlice.actions;
export default notificationSlice.reducer;

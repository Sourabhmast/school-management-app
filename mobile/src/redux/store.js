import { configureStore, combineReducers } from '@reduxjs/toolkit';
import { persistStore, persistReducer, FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER } from 'redux-persist';
import persistConfig from './persistConfig';
import authReducer from './slices/authSlice';
import attendanceReducer from './slices/attendanceSlice';
import studentReducer from './slices/studentSlice';
import notificationReducer from './slices/notificationSlice';
import feeReducer from './slices/feeSlice';

const rootReducer = combineReducers({
  auth: authReducer,
  attendance: attendanceReducer,
  student: studentReducer,
  notification: notificationReducer,
  fee: feeReducer,
});

const persistedReducer = persistReducer(persistConfig, rootReducer);

export const store = configureStore({
  reducer: persistedReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER],
      },
    }),
});

export const persistor = persistStore(store);

import AsyncStorage from '@react-native-async-storage/async-storage';

const persistConfig = {
  key: 'root',
  storage: AsyncStorage,
  whitelist: ['auth', 'user', 'student', 'attendance', 'grades'],
  throttle: 1000,
  version: 1
};

export default persistConfig;

# **MOBILE APP DEVELOPMENT MASTER PROMPT**

## **React Native \+ Expo \+ Redux**

---

## **🎯 MOBILE APP ARCHITECTURE**

### **Tech Stack Rationale**

* **React Native \+ Expo**: Write once, run on iOS & Android  
* **Redux Toolkit**: Centralized state management  
* **React Navigation**: Industry-standard routing  
* **Redux Persist**: Offline-first support  
* **Axios**: HTTP client with interceptors

---

## **📱 PROJECT STRUCTURE**

mobile/

├── src/

│   ├── screens/                    \# Full page components

│   │   ├── auth/

│   │   │   ├── LoginScreen.js

│   │   │   ├── RegisterScreen.js

│   │   │   └── ResetPasswordScreen.js

│   │   │

│   │   ├── admin/

│   │   │   ├── DashboardScreen.js

│   │   │   ├── UserManagementScreen.js

│   │   │   ├── ClassManagementScreen.js

│   │   │   ├── AttendanceScreen.js

│   │   │   ├── FeeManagementScreen.js

│   │   │   ├── ReportScreen.js

│   │   │   └── SettingsScreen.js

│   │   │

│   │   ├── teacher/

│   │   │   ├── DashboardScreen.js

│   │   │   ├── MyClassesScreen.js

│   │   │   ├── MarkAttendanceScreen.js

│   │   │   ├── GradeManagementScreen.js

│   │   │   ├── AssignmentScreen.js

│   │   │   └── MessagingScreen.js

│   │   │

│   │   ├── student/

│   │   │   ├── DashboardScreen.js

│   │   │   ├── AttendanceScreen.js

│   │   │   ├── GradesScreen.js

│   │   │   ├── AssignmentsScreen.js

│   │   │   ├── FeeStatusScreen.js

│   │   │   └── NotificationsScreen.js

│   │   │

│   │   ├── parent/

│   │   │   ├── DashboardScreen.js

│   │   │   ├── ChildProfileScreen.js

│   │   │   ├── AttendanceScreen.js

│   │   │   ├── GradesScreen.js

│   │   │   ├── FeePaymentScreen.js

│   │   │   └── CommunicationScreen.js

│   │   │

│   │   └── common/

│   │       ├── SplashScreen.js

│   │       ├── NotFoundScreen.js

│   │       └── LoadingScreen.js

│   │

│   ├── components/                 \# Reusable UI components

│   │   ├── buttons/

│   │   │   ├── PrimaryButton.js

│   │   │   ├── SecondaryButton.js

│   │   │   └── IconButton.js

│   │   │

│   │   ├── inputs/

│   │   │   ├── TextInput.js

│   │   │   ├── SelectInput.js

│   │   │   ├── DatePicker.js

│   │   │   └── SearchBar.js

│   │   │

│   │   ├── cards/

│   │   │   ├── UserCard.js

│   │   │   ├── ClassCard.js

│   │   │   ├── AttendanceCard.js

│   │   │   └── FeeCard.js

│   │   │

│   │   ├── lists/

│   │   │   ├── StudentList.js

│   │   │   ├── ClassList.js

│   │   │   ├── AttendanceList.js

│   │   │   └── NotificationList.js

│   │   │

│   │   ├── modals/

│   │   │   ├── ConfirmModal.js

│   │   │   ├── AlertModal.js

│   │   │   ├── FormModal.js

│   │   │   └── DatePickerModal.js

│   │   │

│   │   ├── headers/

│   │   │   ├── Header.js

│   │   │   └── TabHeader.js

│   │   │

│   │   ├── loaders/

│   │   │   ├── Spinner.js

│   │   │   ├── SkeletonLoader.js

│   │   │   └── ProgressBar.js

│   │   │

│   │   ├── charts/

│   │   │   ├── BarChart.js

│   │   │   ├── LineChart.js

│   │   │   └── PieChart.js

│   │   │

│   │   ├── empty-states/

│   │   │   ├── EmptyState.js

│   │   │   └── ErrorState.js

│   │   │

│   │   └── index.js               \# Export all components

│   │

│   ├── navigation/                 \# Navigation setup

│   │   ├── AuthNavigator.js

│   │   ├── AdminNavigator.js

│   │   ├── TeacherNavigator.js

│   │   ├── StudentNavigator.js

│   │   ├── ParentNavigator.js

│   │   ├── RootNavigator.js        \# Main navigation handler

│   │   └── LinkingConfiguration.js \# Deep linking

│   │

│   ├── redux/                      \# State management

│   │   ├── slices/

│   │   │   ├── authSlice.js

│   │   │   ├── userSlice.js

│   │   │   ├── studentSlice.js

│   │   │   ├── classSlice.js

│   │   │   ├── attendanceSlice.js

│   │   │   ├── gradeSlice.js

│   │   │   ├── feeSlice.js

│   │   │   ├── notificationSlice.js

│   │   │   ├── assignmentSlice.js

│   │   │   └── settingsSlice.js

│   │   │

│   │   ├── thunks/

│   │   │   ├── authThunks.js

│   │   │   ├── userThunks.js

│   │   │   ├── studentThunks.js

│   │   │   ├── attendanceThunks.js

│   │   │   ├── gradeThunks.js

│   │   │   └── feeThunks.js

│   │   │

│   │   ├── selectors/

│   │   │   ├── authSelectors.js

│   │   │   ├── userSelectors.js

│   │   │   ├── studentSelectors.js

│   │   │   └── ...

│   │   │

│   │   ├── middleware/

│   │   │   └── offlineMiddleware.js

│   │   │

│   │   ├── store.js                \# Redux store config

│   │   └── persistConfig.js        \# Redux Persist config

│   │

│   ├── services/                   \# API calls

│   │   ├── api.js                  \# Axios instance with interceptors

│   │   ├── authService.js

│   │   ├── userService.js

│   │   ├── studentService.js

│   │   ├── classService.js

│   │   ├── attendanceService.js

│   │   ├── gradeService.js

│   │   ├── feeService.js

│   │   ├── paymentService.js

│   │   ├── notificationService.js

│   │   └── reportService.js

│   │

│   ├── utils/                      \# Helper functions

│   │   ├── constants.js

│   │   ├── colors.js

│   │   ├── typography.js

│   │   ├── spacing.js

│   │   ├── validators.js

│   │   ├── dateUtils.js

│   │   ├── formatters.js

│   │   ├── fileUtils.js

│   │   ├── permissionManager.js    \# Handle permissions

│   │   └── errorHandler.js

│   │

│   ├── hooks/                      \# Custom React hooks

│   │   ├── useApi.js               \# API call hook

│   │   ├── useAuth.js              \# Auth hook

│   │   ├── useForm.js              \# Form handling

│   │   ├── useFetch.js             \# Data fetching

│   │   ├── useNotification.js      \# Toast notifications

│   │   ├── useOffline.js           \# Offline detection

│   │   └── useRefresh.js           \# Pull-to-refresh

│   │

│   ├── assets/

│   │   ├── images/

│   │   │   ├── logo.png

│   │   │   ├── icons/

│   │   │   └── illustrations/

│   │   │

│   │   ├── fonts/

│   │   │   ├── Roboto-Regular.ttf

│   │   │   └── Roboto-Bold.ttf

│   │   │

│   │   └── animations/

│   │       └── lottie files

│   │

│   ├── theme/

│   │   ├── colors.js

│   │   ├── typography.js

│   │   ├── spacing.js

│   │   └── theme.js                \# Combine all theme

│   │

│   ├── styles/

│   │   ├── globalStyles.js

│   │   └── commonStyles.js

│   │

│   └── App.js                      \# Root component

│

├── app.json                        \# Expo configuration

├── app.config.js                   \# Dynamic Expo config

├── eas.json                        \# EAS Build config

├── babel.config.js                 \# Babel config

├── .env.example

├── .eslintrc.json

├── jest.config.js

├── package.json

└── README.md

---

## **🎨 UI/UX DESIGN GUIDELINES**

### **Design System**

#### **Colors**

// Primary

const PRIMARY \= '\#007AFF';

const PRIMARY\_LIGHT \= '\#E3F2FD';

const PRIMARY\_DARK \= '\#0051BA';

// Secondary

const SECONDARY \= '\#34C759';

const SECONDARY\_LIGHT \= '\#E8F5E9';

// Neutral

const NEUTRAL\_0 \= '\#FFFFFF';

const NEUTRAL\_50 \= '\#F9FAFB';

const NEUTRAL\_100 \= '\#F3F4F6';

const NEUTRAL\_500 \= '\#6B7280';

const NEUTRAL\_900 \= '\#111827';

// Status

const SUCCESS \= '\#34C759';

const WARNING \= '\#FF9500';

const ERROR \= '\#FF3B30';

const INFO \= '\#007AFF';

// Semantic

const PRESENT \= '\#34C759';

const ABSENT \= '\#FF3B30';

const LEAVE \= '\#FF9500';

#### **Typography**

// Font Families

const FONT\_FAMILY \= {

  regular: 'Roboto-Regular',

  bold: 'Roboto-Bold',

  medium: 'Roboto-Medium',

  light: 'Roboto-Light'

};

// Font Sizes

const FONT\_SIZE \= {

  xs: 12,

  sm: 14,

  base: 16,

  lg: 18,

  xl: 20,

  '2xl': 24,

  '3xl': 30

};

// Line Heights

const LINE\_HEIGHT \= {

  tight: 1.2,

  normal: 1.5,

  relaxed: 1.75

};

#### **Spacing**

const SPACING \= {

  xs: 4,

  sm: 8,

  base: 16,

  lg: 24,

  xl: 32,

  '2xl': 40,

  '3xl': 48

};

### **Component Design Patterns**

#### **Form Components**

// All forms follow same pattern

\<PrimaryInput

  label="Student Name"

  value={formData.name}

  onChangeText={(text) \=\> setFormData({ ...formData, name: text })}

  placeholder="Enter full name"

  error={errors.name}

  required

/\>

#### **List Items**

// Standard list item

\<ListItem

  title="John Doe"

  subtitle="Class X-A | Roll: 05"

  avatar="url"

  onPress={() \=\> navigate('StudentDetail', { id })}

  trailing={\<Icon /\>}

/\>

#### **Cards**

// Dashboard card

\<DashboardCard

  title="Total Students"

  value={1250}

  change="+5%"

  icon="users"

  color={PRIMARY}

/\>

---

## **🔐 AUTHENTICATION FLOW (MOBILE)**

### **Login Screen Implementation**

import React, { useState } from 'react';

import { View, ScrollView } from 'react-native';

import { useDispatch, useSelector } from 'react-redux';

import { login } from '../redux/slices/authSlice';

import PrimaryInput from '../components/inputs/PrimaryInput';

import PrimaryButton from '../components/buttons/PrimaryButton';

export default function LoginScreen({ navigation }) {

  const \[email, setEmail\] \= useState('');

  const \[password, setPassword\] \= useState('');

  const \[errors, setErrors\] \= useState({});

  const dispatch \= useDispatch();

  const { loading } \= useSelector(state \=\> state.auth);

  const handleLogin \= async () \=\> {

    if (\!validate()) return;

    

    try {

      await dispatch(login({ email, password })).unwrap();

      // Navigation handled by Redux middleware

    } catch (error) {

      setErrors({ submit: error.message });

    }

  };

  const validate \= () \=\> {

    const newErrors \= {};

    if (\!email) newErrors.email \= 'Email is required';

    if (\!password) newErrors.password \= 'Password is required';

    setErrors(newErrors);

    return Object.keys(newErrors).length \=== 0;

  };

  return (

    \<ScrollView style={styles.container}\>

      \<View style={styles.content}\>

        \<PrimaryInput

          label="Email"

          value={email}

          onChangeText={setEmail}

          keyboardType="email-address"

          error={errors.email}

          required

        /\>

        \<PrimaryInput

          label="Password"

          value={password}

          onChangeText={setPassword}

          secureTextEntry

          error={errors.password}

          required

        /\>

        {errors.submit && (

          \<Text style={styles.errorText}\>{errors.submit}\</Text\>

        )}

        \<PrimaryButton

          title="Login"

          onPress={handleLogin}

          loading={loading}

          style={styles.loginButton}

        /\>

        \<TouchableOpacity onPress={() \=\> navigation.navigate('ForgotPassword')}\>

          \<Text style={styles.forgotPassword}\>Forgot Password?\</Text\>

        \</TouchableOpacity\>

        \<TouchableOpacity onPress={() \=\> navigation.navigate('Register')}\>

          \<Text style={styles.registerLink}\>

            Don't have an account? \<Text style={styles.registerBold}\>Register\</Text\>

          \</Text\>

        \</TouchableOpacity\>

      \</View\>

    \</ScrollView\>

  );

}

---

## **📡 API INTEGRATION WITH REDUX**

### **API Service with Interceptors**

// services/api.js

import axios from 'axios';

import { store } from '../redux/store';

import { logout } from '../redux/slices/authSlice';

const api \= axios.create({

  baseURL: process.env.API\_URL || 'http://localhost:3000/api',

  timeout: 10000

});

// Request interceptor \- Add token

api.interceptors.request.use(

  (config) \=\> {

    const { token } \= store.getState().auth;

    if (token) {

      config.headers.Authorization \= \`Bearer ${token}\`;

    }

    return config;

  },

  (error) \=\> Promise.reject(error)

);

// Response interceptor \- Handle 401

api.interceptors.response.use(

  (response) \=\> response,

  async (error) \=\> {

    const { response } \= error;

    

    if (response?.status \=== 401\) {

      store.dispatch(logout());

    }

    

    return Promise.reject(error);

  }

);

export default api;

### **Async Thunk Example**

// redux/thunks/attendanceThunks.js

import { createAsyncThunk } from '@reduxjs/toolkit';

import attendanceService from '../../services/attendanceService';

export const fetchAttendance \= createAsyncThunk(

  'attendance/fetchAttendance',

  async (params, { rejectWithValue }) \=\> {

    try {

      const response \= await attendanceService.getAttendance(params);

      return response.data;

    } catch (error) {

      return rejectWithValue(error.response?.data?.message);

    }

  }

);

export const markAttendance \= createAsyncThunk(

  'attendance/markAttendance',

  async (data, { rejectWithValue }) \=\> {

    try {

      const response \= await attendanceService.markAttendance(data);

      return response.data;

    } catch (error) {

      return rejectWithValue(error.response?.data?.message);

    }

  }

);

### **Redux Slice**

// redux/slices/attendanceSlice.js

import { createSlice } from '@reduxjs/toolkit';

import { fetchAttendance, markAttendance } from '../thunks/attendanceThunks';

const initialState \= {

  records: \[\],

  loading: false,

  error: null,

  filters: {}

};

const attendanceSlice \= createSlice({

  name: 'attendance',

  initialState,

  reducers: {

    setFilters: (state, action) \=\> {

      state.filters \= action.payload;

    },

    clearAttendance: (state) \=\> {

      state.records \= \[\];

    }

  },

  extraReducers: (builder) \=\> {

    builder

      // Fetch attendance

      .addCase(fetchAttendance.pending, (state) \=\> {

        state.loading \= true;

        state.error \= null;

      })

      .addCase(fetchAttendance.fulfilled, (state, action) \=\> {

        state.loading \= false;

        state.records \= action.payload;

      })

      .addCase(fetchAttendance.rejected, (state, action) \=\> {

        state.loading \= false;

        state.error \= action.payload;

      })

      

      // Mark attendance

      .addCase(markAttendance.pending, (state) \=\> {

        state.loading \= true;

        state.error \= null;

      })

      .addCase(markAttendance.fulfilled, (state, action) \=\> {

        state.loading \= false;

        // Update records

      })

      .addCase(markAttendance.rejected, (state, action) \=\> {

        state.loading \= false;

        state.error \= action.payload;

      });

  }

});

export default attendanceSlice.reducer;

---

## **🎯 SCREEN IMPLEMENTATION EXAMPLES**

### **Admin Dashboard Screen**

import React, { useEffect } from 'react';

import { View, ScrollView, StyleSheet } from 'react-native';

import { useDispatch, useSelector } from 'react-redux';

import DashboardCard from '../components/cards/DashboardCard';

import { fetchDashboardMetrics } from '../redux/thunks/dashboardThunks';

import { PRIMARY, SUCCESS, WARNING, ERROR } from '../utils/colors';

export default function AdminDashboardScreen() {

  const dispatch \= useDispatch();

  const { metrics, loading } \= useSelector(state \=\> state.dashboard);

  useEffect(() \=\> {

    dispatch(fetchDashboardMetrics());

  }, \[dispatch\]);

  if (loading) return \<Spinner /\>;

  return (

    \<ScrollView style={styles.container}\>

      \<View style={styles.grid}\>

        \<DashboardCard

          title="Total Students"

          value={metrics?.totalStudents}

          change="+5%"

          icon="users"

          color={PRIMARY}

        /\>

        

        \<DashboardCard

          title="Total Teachers"

          value={metrics?.totalTeachers}

          color={SUCCESS}

          icon="user-tie"

        /\>

        

        \<DashboardCard

          title="Attendance Today"

          value={\`${metrics?.attendanceToday}%\`}

          color={WARNING}

          icon="chart-pie"

        /\>

        

        \<DashboardCard

          title="Fees Pending"

          value={\`₹${metrics?.feesPending}\`}

          color={ERROR}

          icon="credit-card"

        /\>

      \</View\>

      {/\* Recent Activities \*/}

      \<View style={styles.section}\>

        \<Text style={styles.sectionTitle}\>Recent Activities\</Text\>

        \<ActivityList items={metrics?.recentActivities} /\>

      \</View\>

    \</ScrollView\>

  );

}

const styles \= StyleSheet.create({

  container: {

    flex: 1,

    backgroundColor: '\#F9FAFB'

  },

  grid: {

    flexDirection: 'row',

    flexWrap: 'wrap',

    padding: 16,

    gap: 12

  },

  section: {

    padding: 16

  },

  sectionTitle: {

    fontSize: 18,

    fontWeight: 'bold',

    marginBottom: 12

  }

});

---

## **🔌 OFFLINE-FIRST IMPLEMENTATION**

### **Redux Persist Setup**

// redux/persistConfig.js

import AsyncStorage from '@react-native-async-storage/async-storage';

import { persistStore, persistReducer } from 'redux-persist';

const persistConfig \= {

  key: 'root',

  storage: AsyncStorage,

  whitelist: \['auth', 'user', 'student', 'attendance', 'grades'\],

  throttle: 1000,

  version: 1

};

export default persistConfig;

### **Offline Sync Hook**

// hooks/useOfflineSync.js

import { useEffect } from 'react';

import { useNetInfo } from '@react-native-community/netinfo';

import { useDispatch } from 'react-redux';

import { syncOfflineData } from '../redux/slices/syncSlice';

export const useOfflineSync \= () \=\> {

  const netInfo \= useNetInfo();

  const dispatch \= useDispatch();

  useEffect(() \=\> {

    if (netInfo.isConnected && netInfo.isInternetReachable) {

      // Sync pending changes

      dispatch(syncOfflineData());

    }

  }, \[netInfo.isConnected\]);

  return netInfo;

};

---

## **📲 PUSH NOTIFICATIONS**

### **Firebase Cloud Messaging Setup**

// services/notificationService.js

import \* as Notifications from 'expo-notifications';

import \* as Device from 'expo-device';

import messaging from '@react-native-firebase/messaging';

export const initializePushNotifications \= async () \=\> {

  // Request permissions

  const { status } \= await Notifications.requestPermissionsAsync();

  if (status \!== 'granted') return;

  // Get device token

  const token \= (await messaging().getToken()).then(token \=\> {

    console.log('Device Token:', token);

    // Send token to backend

    return token;

  });

  // Handle notification when app is foreground

  Notifications.setNotificationHandler({

    handleNotification: async (notification) \=\> ({

      shouldShowAlert: true,

      shouldPlaySound: true,

      shouldSetBadge: true,

    }),

  });

  // Listen for notifications

  const subscription \= Notifications.addNotificationResponseListener(

    ({ notification }) \=\> {

      // Handle notification tap

      handleNotificationTap(notification);

    }

  );

  return subscription;

};

const handleNotificationTap \= (notification) \=\> {

  const { data } \= notification.request.content;

  // Navigate based on notification type

  if (data.type \=== 'fee\_reminder') {

    navigation.navigate('FeeScreen');

  } else if (data.type \=== 'attendance\_alert') {

    navigation.navigate('AttendanceScreen');

  }

};

---

## **🧪 COMPONENT TESTING**

### **Example Test**

// \_\_tests\_\_/LoginScreen.test.js

import React from 'react';

import { render, fireEvent, waitFor } from '@testing-library/react-native';

import { Provider } from 'react-redux';

import store from '../redux/store';

import LoginScreen from '../screens/auth/LoginScreen';

describe('LoginScreen', () \=\> {

  it('should render login form', () \=\> {

    const { getByPlaceholderText } \= render(

      \<Provider store={store}\>

        \<LoginScreen /\>

      \</Provider\>

    );

    expect(getByPlaceholderText('Enter email')).toBeTruthy();

    expect(getByPlaceholderText('Enter password')).toBeTruthy();

  });

  it('should show validation errors', () \=\> {

    const { getByText, getByPlaceholderText } \= render(

      \<Provider store={store}\>

        \<LoginScreen /\>

      \</Provider\>

    );

    fireEvent.press(getByText('Login'));

    waitFor(() \=\> {

      expect(getByText('Email is required')).toBeTruthy();

    });

  });

});

---

## **🎬 NAVIGATION SETUP**

### **Root Navigator**

// navigation/RootNavigator.js

import React from 'react';

import { useSelector } from 'react-redux';

import { NavigationContainer } from '@react-navigation/native';

import AuthNavigator from './AuthNavigator';

import AdminNavigator from './AdminNavigator';

import TeacherNavigator from './TeacherNavigator';

import StudentNavigator from './StudentNavigator';

import SplashScreen from '../screens/common/SplashScreen';

export default function RootNavigator() {

  const { token, role, loading } \= useSelector(state \=\> state.auth);

  if (loading) return \<SplashScreen /\>;

  if (\!token) {

    return (

      \<NavigationContainer\>

        \<AuthNavigator /\>

      \</NavigationContainer\>

    );

  }

  return (

    \<NavigationContainer\>

      {role \=== 'admin' && \<AdminNavigator /\>}

      {role \=== 'teacher' && \<TeacherNavigator /\>}

      {role \=== 'student' && \<StudentNavigator /\>}

    \</NavigationContainer\>

  );

}

---

## **📦 EXPO/BUILD CONFIGURATION**

### **app.json**

{

  "expo": {

    "name": "School Management",

    "slug": "school-management",

    "version": "1.0.0",

    "orientation": "portrait",

    "icon": "./src/assets/images/icon.png",

    "splash": {

      "image": "./src/assets/images/splash.png",

      "resizeMode": "contain",

      "backgroundColor": "\#ffffff"

    },

    "platforms": \["ios", "android"\],

    "android": {

      "adaptiveIcon": {

        "foregroundImage": "./src/assets/images/adaptive-icon.png",

        "backgroundColor": "\#ffffff"

      },

      "package": "com.schoolmanagement.app",

      "versionCode": 1

    },

    "ios": {

      "supportsTablet": true,

      "bundleIdentifier": "com.schoolmanagement.app",

      "buildNumber": "1"

    },

    "plugins": \[

      "expo-notifications",

      "expo-camera",

      "expo-file-system"

    \],

    "extra": {

      "eas": {

        "projectId": "your-project-id"

      }

    }

  }

}

---

## **🚀 BUILD & DEPLOYMENT**

### **Local Development**

\# Install dependencies

npm install

\# Start development server

expo start

\# Preview on device

\# Scan QR code with Expo Go app

### **Build with EAS**

\# Install EAS CLI

npm install \-g eas-cli

\# Configure project

eas build:configure

\# Build for iOS

eas build \--platform ios

\# Build for Android

eas build \--platform android

\# Submit to app stores

eas submit \--platform ios \--latest

eas submit \--platform android \--latest

---

## **📋 DEVELOPMENT CHECKLIST**

* \[ \] Set up project structure  
* \[ \] Configure Redux & Redux Persist  
* \[ \] Implement authentication flow  
* \[ \] Set up API service with interceptors  
* \[ \] Create core screens  
* \[ \] Implement navigation  
* \[ \] Add push notifications  
* \[ \] Implement offline support  
* \[ \] Add error handling  
* \[ \] Create theme/colors  
* \[ \] Write unit tests  
* \[ \] Performance optimization  
* \[ \] Build for iOS & Android  
* \[ \] Test on real devices

This mobile development prompt provides everything needed to build a professional, feature-rich mobile application.


import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import StudentDashboardScreen from '../screens/student/DashboardScreen';
import NotificationsScreen from '../screens/common/NotificationsScreen';
import SettingsScreen from '../screens/common/SettingsScreen';
import { PRIMARY, NEUTRAL_500 } from '../utils/colors';
import { View, Text } from 'react-native';

const Tab = createBottomTabNavigator();

const Placeholder = ({ name }) => (
  <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
    <Text>{name} Screen Coming Soon!</Text>
  </View>
);

export default function StudentNavigator() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ focused, color, size }) => {
          let iconName;
          if (route.name === 'Dashboard') iconName = focused ? 'view-dashboard' : 'view-dashboard-outline';
          else if (route.name === 'Attendance') iconName = focused ? 'calendar-check' : 'calendar-check-outline';
          else if (route.name === 'Grades') iconName = focused ? 'book-open-page-variant' : 'book-open-page-variant-outline';
          else if (route.name === 'Notifications') iconName = focused ? 'bell' : 'bell-outline';
          else if (route.name === 'Profile') iconName = focused ? 'account' : 'account-outline';
          
          return <MaterialCommunityIcons name={iconName} size={size} color={color} />;
        },
        tabBarActiveTintColor: PRIMARY,
        tabBarInactiveTintColor: NEUTRAL_500,
        headerShown: false,
        tabBarStyle: {
          height: 60,
          paddingBottom: 10,
          paddingTop: 5,
        }
      })}
    >
      <Tab.Screen name="Dashboard" component={StudentDashboardScreen} />
      <Tab.Screen name="Attendance" children={() => <Placeholder name="Attendance" />} />
      <Tab.Screen name="Grades" children={() => <Placeholder name="Grades" />} />
      <Tab.Screen name="Notifications" component={NotificationsScreen} />
      <Tab.Screen name="Profile" component={SettingsScreen} />
    </Tab.Navigator>
  );
}

import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import ParentDashboardScreen from '../screens/parent/DashboardScreen';
import NotificationsScreen from '../screens/common/NotificationsScreen';
import FeeStatusScreen from '../screens/parent/FeeStatusScreen';
import SettingsScreen from '../screens/common/SettingsScreen';
import { PRIMARY, NEUTRAL_500 } from '../utils/colors';
import { View, Text } from 'react-native';

const Tab = createBottomTabNavigator();

const Placeholder = ({ name }) => (
  <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
    <Text>{name} Screen Coming Soon!</Text>
  </View>
);

export default function ParentNavigator() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ focused, color, size }) => {
          let iconName;
          if (route.name === 'Dashboard') iconName = focused ? 'view-dashboard' : 'view-dashboard-outline';
          else if (route.name === 'Child') iconName = focused ? 'account-child' : 'account-child-outline';
          else if (route.name === 'Fees') iconName = focused ? 'credit-card' : 'credit-card-outline';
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
      <Tab.Screen name="Dashboard" component={ParentDashboardScreen} />
      <Tab.Screen name="Child" children={() => <Placeholder name="Child Progress" />} />
      <Tab.Screen name="Fees" component={FeeStatusScreen} />
      <Tab.Screen name="Notifications" component={NotificationsScreen} />
      <Tab.Screen name="Profile" component={SettingsScreen} />
    </Tab.Navigator>
  );
}

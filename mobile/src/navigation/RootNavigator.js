import React from 'react';
import { useSelector } from 'react-redux';
import { NavigationContainer } from '@react-navigation/native';
import AuthNavigator from './AuthNavigator';
import AdminNavigator from './AdminNavigator';
import TeacherNavigator from './TeacherNavigator';
import StudentNavigator from './StudentNavigator';
import ParentNavigator from './ParentNavigator';
import { View, Text, ActivityIndicator } from 'react-native';
import { PRIMARY } from '../utils/colors';

export default function RootNavigator() {
  const { token, role, loading } = useSelector(state => state.auth);

  if (loading) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <ActivityIndicator size="large" color={PRIMARY} />
      </View>
    );
  }

  return (
    <NavigationContainer>
      {!token ? (
        <AuthNavigator />
      ) : (
        <>
          {role === 'admin' && <AdminNavigator />}
          {role === 'teacher' && <TeacherNavigator />}
          {role === 'student' && <StudentNavigator />}
          {role === 'parent' && <ParentNavigator />}
          {role !== 'admin' && role !== 'teacher' && role !== 'student' && role !== 'parent' && (
            <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
              <Text>Welcome {role}! Your dashboard is under construction.</Text>
            </View>
          )}
        </>
      )}
    </NavigationContainer>
  );
}

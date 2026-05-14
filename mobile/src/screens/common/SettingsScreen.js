import React from 'react';
import { View, Text, StyleSheet, SafeAreaView, TouchableOpacity, ScrollView } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { logout } from '../../redux/slices/authSlice';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { NEUTRAL_50, NEUTRAL_0, NEUTRAL_900, NEUTRAL_500, ERROR, PRIMARY } from '../../utils/colors';

const SettingItem = ({ icon, title, subtitle, onPress, color }) => (
  <TouchableOpacity style={styles.settingItem} onPress={onPress}>
    <View style={[styles.iconBox, { backgroundColor: (color || PRIMARY) + '15' }]}>
      <MaterialCommunityIcons name={icon} size={22} color={color || PRIMARY} />
    </View>
    <View style={styles.settingInfo}>
      <Text style={styles.settingTitle}>{title}</Text>
      {subtitle && <Text style={styles.settingSubtitle}>{subtitle}</Text>}
    </View>
    <MaterialCommunityIcons name="chevron-right" size={20} color={NEUTRAL_500} />
  </TouchableOpacity>
);

export default function SettingsScreen() {
  const dispatch = useDispatch();
  const { user } = useSelector(state => state.auth);

  const handleLogout = () => {
    dispatch(logout());
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView style={styles.container}>
        <View style={styles.header}>
          <Text style={styles.title}>Settings</Text>
        </View>

        <View style={styles.profileSection}>
          <View style={styles.avatarLarge}>
            <Text style={styles.avatarLargeText}>{user?.name?.[0] || 'U'}</Text>
          </View>
          <Text style={styles.userName}>{user?.name || 'User Name'}</Text>
          <Text style={styles.userRole}>{user?.role?.toUpperCase() || 'ROLE'}</Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionLabel}>Account</Text>
          <SettingItem icon="account-outline" title="Personal Information" subtitle="Update your profile details" />
          <SettingItem icon="lock-outline" title="Security" subtitle="Password and authentication" />
          <SettingItem icon="bell-outline" title="Notifications" subtitle="Push and email settings" />
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionLabel}>Support</Text>
          <SettingItem icon="help-circle-outline" title="Help Center" />
          <SettingItem icon="information-outline" title="About App" />
          <SettingItem icon="shield-check-outline" title="Privacy Policy" />
        </View>

        <TouchableOpacity style={styles.logoutBtn} onPress={handleLogout}>
          <MaterialCommunityIcons name="logout" size={20} color={ERROR} />
          <Text style={styles.logoutText}>Logout</Text>
        </TouchableOpacity>

        <Text style={styles.version}>Version 1.0.0 (Build 001)</Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: NEUTRAL_50,
  },
  container: {
    flex: 1,
  },
  header: {
    padding: 20,
    paddingBottom: 0,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: NEUTRAL_900,
  },
  profileSection: {
    alignItems: 'center',
    padding: 30,
    backgroundColor: NEUTRAL_0,
    margin: 20,
    borderRadius: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 3,
  },
  avatarLarge: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: PRIMARY,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  avatarLargeText: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#FFF',
  },
  userName: {
    fontSize: 20,
    fontWeight: 'bold',
    color: NEUTRAL_900,
  },
  userRole: {
    fontSize: 12,
    color: NEUTRAL_500,
    marginTop: 4,
    letterSpacing: 1,
  },
  section: {
    paddingHorizontal: 20,
    marginBottom: 24,
  },
  sectionLabel: {
    fontSize: 14,
    fontWeight: 'bold',
    color: NEUTRAL_500,
    textTransform: 'uppercase',
    marginBottom: 12,
    marginLeft: 4,
  },
  settingItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: NEUTRAL_0,
    padding: 12,
    borderRadius: 16,
    marginBottom: 8,
  },
  iconBox: {
    width: 40,
    height: 40,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  settingInfo: {
    flex: 1,
  },
  settingTitle: {
    fontSize: 15,
    fontWeight: '600',
    color: NEUTRAL_900,
  },
  settingSubtitle: {
    fontSize: 12,
    color: NEUTRAL_500,
    marginTop: 2,
  },
  logoutBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: ERROR + '10',
    marginHorizontal: 20,
    padding: 16,
    borderRadius: 16,
    marginTop: 20,
  },
  logoutText: {
    color: ERROR,
    fontWeight: 'bold',
    marginLeft: 8,
    fontSize: 16,
  },
  version: {
    textAlign: 'center',
    color: NEUTRAL_500,
    fontSize: 12,
    marginVertical: 30,
  },
});

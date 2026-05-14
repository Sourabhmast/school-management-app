import React from 'react';
import { View, ScrollView, StyleSheet, Text, SafeAreaView } from 'react-native';
import DashboardCard from '../../components/cards/DashboardCard';
import { PRIMARY, SUCCESS, WARNING, ERROR, NEUTRAL_50 } from '../../utils/colors';

export default function AdminDashboardScreen() {
  const metrics = {
    totalStudents: '1,250',
    totalTeachers: '84',
    attendanceToday: '94%',
    feesPending: '₹45,000',
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView style={styles.container} contentContainerStyle={styles.content}>
        <View style={styles.header}>
          <View>
            <Text style={styles.greeting}>Hello, Admin</Text>
            <Text style={styles.date}>Thursday, 14 May 2026</Text>
          </View>
          <View style={styles.profileCircle}>
            <Text style={styles.profileText}>A</Text>
          </View>
        </View>

        <View style={styles.grid}>
          <DashboardCard
            title="Total Students"
            value={metrics.totalStudents}
            change="+5%"
            icon="account-group"
            color={PRIMARY}
          />
          <DashboardCard
            title="Total Teachers"
            value={metrics.totalTeachers}
            icon="account-tie"
            color={SUCCESS}
          />
          <DashboardCard
            title="Attendance"
            value={metrics.attendanceToday}
            icon="calendar-check"
            color={WARNING}
          />
          <DashboardCard
            title="Fees Pending"
            value={metrics.feesPending}
            icon="credit-card-outline"
            color={ERROR}
          />
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Quick Actions</Text>
          <View style={styles.actionGrid}>
            {['Mark Attendance', 'Add Student', 'Generate Report', 'Send Notice'].map((action, index) => (
              <View key={index} style={styles.actionItem}>
                <View style={styles.actionIcon}>
                  <Text style={styles.actionIconText}>{action[0]}</Text>
                </View>
                <Text style={styles.actionText}>{action}</Text>
              </View>
            ))}
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Recent Notices</Text>
          <View style={styles.noticeCard}>
            <Text style={styles.noticeTitle}>Annual Sports Day</Text>
            <Text style={styles.noticeDescription}>The annual sports day will be held on 20th May. All students must attend.</Text>
            <Text style={styles.noticeTime}>2 hours ago</Text>
          </View>
        </View>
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
  content: {
    padding: 20,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 24,
  },
  greeting: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#111827',
  },
  date: {
    fontSize: 14,
    color: '#6B7280',
    marginTop: 4,
  },
  profileCircle: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: PRIMARY,
    justifyContent: 'center',
    alignItems: 'center',
  },
  profileText: {
    color: '#FFF',
    fontSize: 18,
    fontWeight: 'bold',
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  section: {
    marginTop: 32,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#111827',
    marginBottom: 16,
  },
  actionGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  actionItem: {
    alignItems: 'center',
    width: '23%',
  },
  actionIcon: {
    width: 50,
    height: 50,
    borderRadius: 12,
    backgroundColor: '#FFF',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  actionIconText: {
    fontSize: 20,
    color: PRIMARY,
    fontWeight: 'bold',
  },
  actionText: {
    fontSize: 10,
    textAlign: 'center',
    color: '#4B5563',
    fontWeight: '500',
  },
  noticeCard: {
    backgroundColor: '#FFF',
    padding: 16,
    borderRadius: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  noticeTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#111827',
  },
  noticeDescription: {
    fontSize: 14,
    color: '#4B5563',
    marginTop: 4,
    lineHeight: 20,
  },
  noticeTime: {
    fontSize: 12,
    color: '#9CA3AF',
    marginTop: 12,
  },
});

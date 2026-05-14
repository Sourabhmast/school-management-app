import React from 'react';
import { View, ScrollView, StyleSheet, Text, SafeAreaView, TouchableOpacity } from 'react-native';
import DashboardCard from '../../components/cards/DashboardCard';
import { PRIMARY, SUCCESS, WARNING, NEUTRAL_50, NEUTRAL_0 } from '../../utils/colors';
import { MaterialCommunityIcons } from '@expo/vector-icons';

export default function TeacherDashboardScreen() {
  const metrics = {
    myClasses: '4',
    totalStudents: '160',
    attendanceMarked: '2/4',
    pendingAssignments: '12',
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView style={styles.container} contentContainerStyle={styles.content}>
        <View style={styles.header}>
          <View>
            <Text style={styles.greeting}>Hello, Mr. Smith</Text>
            <Text style={styles.role}>Class Teacher: X-A</Text>
          </View>
          <View style={styles.profileCircle}>
            <Text style={styles.profileText}>TS</Text>
          </View>
        </View>

        <View style={styles.grid}>
          <DashboardCard
            title="My Classes"
            value={metrics.myClasses}
            icon="school"
            color={PRIMARY}
          />
          <DashboardCard
            title="Total Students"
            value={metrics.totalStudents}
            icon="account-group"
            color={SUCCESS}
          />
          <DashboardCard
            title="Attendance Done"
            value={metrics.attendanceMarked}
            icon="calendar-check"
            color={WARNING}
          />
          <DashboardCard
            title="Assignments"
            value={metrics.pendingAssignments}
            icon="file-document-edit-outline"
            color="#8E44AD"
          />
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Today's Schedule</Text>
          {[
            { time: '09:00 AM', subject: 'Mathematics', class: 'X-A', room: '102' },
            { time: '10:30 AM', subject: 'Physics', class: 'X-B', room: '104' },
            { time: '12:00 PM', subject: 'Mathematics', class: 'IX-C', room: '101' },
          ].map((item, index) => (
            <View key={index} style={styles.scheduleCard}>
              <View style={styles.timeBox}>
                <Text style={styles.timeText}>{item.time}</Text>
              </View>
              <View style={styles.classInfo}>
                <Text style={styles.subjectText}>{item.subject}</Text>
                <Text style={styles.classText}>Class {item.class} | Room {item.room}</Text>
              </View>
              <TouchableOpacity style={styles.actionBtn}>
                <MaterialCommunityIcons name="chevron-right" size={24} color={PRIMARY} />
              </TouchableOpacity>
            </View>
          ))}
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
  role: {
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
  scheduleCard: {
    flexDirection: 'row',
    backgroundColor: NEUTRAL_0,
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  timeBox: {
    backgroundColor: PRIMARY + '15',
    padding: 8,
    borderRadius: 8,
    marginRight: 16,
    width: 80,
    alignItems: 'center',
  },
  timeText: {
    fontSize: 12,
    fontWeight: 'bold',
    color: PRIMARY,
  },
  classInfo: {
    flex: 1,
  },
  subjectText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#111827',
  },
  classText: {
    fontSize: 13,
    color: '#6B7280',
    marginTop: 2,
  },
  actionBtn: {
    padding: 4,
  },
});

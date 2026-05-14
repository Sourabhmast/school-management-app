import React from 'react';
import { View, ScrollView, StyleSheet, Text, SafeAreaView, TouchableOpacity } from 'react-native';
import DashboardCard from '../../components/cards/DashboardCard';
import { PRIMARY, SUCCESS, WARNING, ERROR, NEUTRAL_50, NEUTRAL_0 } from '../../utils/colors';
import { MaterialCommunityIcons } from '@expo/vector-icons';

export default function StudentDashboardScreen() {
  const metrics = {
    attendance: '92%',
    currentGrade: 'A',
    dueFees: '₹0',
    rank: '5th',
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView style={styles.container} contentContainerStyle={styles.content}>
        <View style={styles.header}>
          <View>
            <Text style={styles.greeting}>Hello, John</Text>
            <Text style={styles.role}>Class: X-A | Roll: 101</Text>
          </View>
          <View style={styles.profileCircle}>
            <Text style={styles.profileText}>JD</Text>
          </View>
        </View>

        <View style={styles.grid}>
          <DashboardCard
            title="Attendance"
            value={metrics.attendance}
            icon="calendar-check"
            color={SUCCESS}
          />
          <DashboardCard
            title="Academic Grade"
            value={metrics.currentGrade}
            icon="book-open-variant"
            color={PRIMARY}
          />
          <DashboardCard
            title="Class Rank"
            value={metrics.rank}
            icon="medal-outline"
            color={WARNING}
          />
          <DashboardCard
            title="Due Fees"
            value={metrics.dueFees}
            icon="credit-card-outline"
            color={ERROR}
          />
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Homework & Assignments</Text>
          {[
            { subject: 'Mathematics', title: 'Calculus Exercises', deadline: 'Today', status: 'Pending' },
            { subject: 'English', title: 'Essay on Environment', deadline: 'Tomorrow', status: 'Submitted' },
            { subject: 'Physics', title: 'Lab Report - Optics', deadline: '18 May', status: 'Pending' },
          ].map((item, index) => (
            <View key={index} style={styles.assignmentCard}>
              <View style={styles.assignmentInfo}>
                <Text style={styles.assignmentSubject}>{item.subject}</Text>
                <Text style={styles.assignmentTitle}>{item.title}</Text>
                <Text style={styles.assignmentDeadline}>Deadline: {item.deadline}</Text>
              </View>
              <View style={[styles.statusBadge, item.status === 'Submitted' ? styles.statusDone : styles.statusPending]}>
                <Text style={[styles.statusText, item.status === 'Submitted' ? styles.statusTextDone : styles.statusTextPending]}>
                  {item.status}
                </Text>
              </View>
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
  assignmentCard: {
    flexDirection: 'row',
    backgroundColor: NEUTRAL_0,
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    alignItems: 'center',
    justifyContent: 'space-between',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  assignmentInfo: {
    flex: 1,
  },
  assignmentSubject: {
    fontSize: 12,
    fontWeight: 'bold',
    color: PRIMARY,
    textTransform: 'uppercase',
  },
  assignmentTitle: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#111827',
    marginTop: 2,
  },
  assignmentDeadline: {
    fontSize: 12,
    color: '#6B7280',
    marginTop: 4,
  },
  statusBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },
  statusPending: {
    backgroundColor: ERROR + '15',
  },
  statusDone: {
    backgroundColor: SUCCESS + '15',
  },
  statusText: {
    fontSize: 11,
    fontWeight: 'bold',
  },
  statusTextPending: {
    color: ERROR,
  },
  statusTextDone: {
    color: SUCCESS,
  },
});

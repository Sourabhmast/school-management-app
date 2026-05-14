import React from 'react';
import { View, ScrollView, StyleSheet, Text, SafeAreaView, TouchableOpacity } from 'react-native';
import DashboardCard from '../../components/cards/DashboardCard';
import { PRIMARY, SUCCESS, WARNING, ERROR, NEUTRAL_50, NEUTRAL_0 } from '../../utils/colors';
import { MaterialCommunityIcons } from '@expo/vector-icons';

export default function ParentDashboardScreen() {
  const metrics = {
    attendance: '95%',
    latestGrade: 'A+',
    dueFees: '₹5,200',
    notices: '3 New',
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView style={styles.container} contentContainerStyle={styles.content}>
        <View style={styles.header}>
          <View>
            <Text style={styles.greeting}>Hello, Mrs. Doe</Text>
            <Text style={styles.role}>Child: John Doe (Class X-A)</Text>
          </View>
          <View style={styles.profileCircle}>
            <Text style={styles.profileText}>PD</Text>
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
            title="Latest Grade"
            value={metrics.latestGrade}
            icon="medal-outline"
            color={PRIMARY}
          />
          <DashboardCard
            title="Pending Fees"
            value={metrics.dueFees}
            icon="credit-card-outline"
            color={ERROR}
          />
          <DashboardCard
            title="New Notices"
            value={metrics.notices}
            icon="bell-ring-outline"
            color={WARNING}
          />
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Child's Performance</Text>
          <View style={styles.performanceCard}>
            <View style={styles.perfRow}>
              <Text style={styles.perfLabel}>Mathematics</Text>
              <Text style={styles.perfValue}>92/100</Text>
            </View>
            <View style={styles.perfRow}>
              <Text style={styles.perfLabel}>Science</Text>
              <Text style={styles.perfValue}>88/100</Text>
            </View>
            <View style={styles.perfRow}>
              <Text style={styles.perfLabel}>English</Text>
              <Text style={styles.perfValue}>95/100</Text>
            </View>
            <TouchableOpacity style={styles.viewReportBtn}>
              <Text style={styles.viewReportText}>View Full Report Card</Text>
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Upcoming Events</Text>
          <View style={styles.eventCard}>
            <MaterialCommunityIcons name="calendar-clock" size={24} color={PRIMARY} />
            <View style={styles.eventInfo}>
              <Text style={styles.eventTitle}>Parent-Teacher Meeting</Text>
              <Text style={styles.eventDate}>Saturday, 20 May | 10:00 AM</Text>
            </View>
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
  performanceCard: {
    backgroundColor: NEUTRAL_0,
    borderRadius: 16,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  perfRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  perfLabel: {
    fontSize: 14,
    color: '#4B5563',
  },
  perfValue: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#111827',
  },
  viewReportBtn: {
    marginTop: 12,
    paddingVertical: 12,
    borderTopWidth: 1,
    borderTopColor: '#F3F4F6',
    alignItems: 'center',
  },
  viewReportText: {
    color: PRIMARY,
    fontWeight: 'bold',
    fontSize: 14,
  },
  eventCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: NEUTRAL_0,
    borderRadius: 16,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  eventInfo: {
    marginLeft: 16,
  },
  eventTitle: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#111827',
  },
  eventDate: {
    fontSize: 13,
    color: '#6B7280',
    marginTop: 2,
  },
});

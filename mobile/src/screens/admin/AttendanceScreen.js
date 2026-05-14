import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, FlatList, SafeAreaView, TouchableOpacity } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import AttendanceListItem from '../../components/lists/AttendanceListItem';
import PrimaryButton from '../../components/buttons/PrimaryButton';
import { PRIMARY, NEUTRAL_50, NEUTRAL_0, NEUTRAL_900 } from '../../utils/colors';

export default function AttendanceScreen() {
  const [students, setStudents] = useState([
    { id: '1', name: 'John Doe', rollNo: '101', status: 'present' },
    { id: '2', name: 'Jane Smith', rollNo: '102', status: 'present' },
    { id: '3', name: 'Michael Brown', rollNo: '103', status: 'absent' },
    { id: '4', name: 'Emily Davis', rollNo: '104', status: 'present' },
    { id: '5', name: 'Chris Wilson', rollNo: '105', status: 'present' },
  ]);

  const handleToggle = (id, status) => {
    setStudents(prev => prev.map(s => s.id === id ? { ...s, status } : s));
  };

  const handleSave = () => {
    console.log('Saving attendance:', students);
    // dispatch(markAttendance(students));
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <View style={styles.header}>
          <Text style={styles.title}>Mark Attendance</Text>
          <Text style={styles.subtitle}>Class X-A | {new Date().toLocaleDateString()}</Text>
        </View>

        <View style={styles.statsRow}>
          <View style={styles.statBox}>
            <Text style={styles.statLabel}>Total</Text>
            <Text style={styles.statValue}>{students.length}</Text>
          </View>
          <View style={[styles.statBox, { borderLeftWidth: 1, borderColor: '#EEE' }]}>
            <Text style={styles.statLabel}>Present</Text>
            <Text style={[styles.statValue, { color: '#34C759' }]}>
              {students.filter(s => s.status === 'present').length}
            </Text>
          </View>
          <View style={[styles.statBox, { borderLeftWidth: 1, borderColor: '#EEE' }]}>
            <Text style={styles.statLabel}>Absent</Text>
            <Text style={[styles.statValue, { color: '#FF3B30' }]}>
              {students.filter(s => s.status === 'absent').length}
            </Text>
          </View>
        </View>

        <FlatList
          data={students}
          keyExtractor={item => item.id}
          renderItem={({ item }) => (
            <AttendanceListItem 
              student={item} 
              status={item.status} 
              onToggle={(status) => handleToggle(item.id, status)} 
            />
          )}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
        />

        <View style={styles.footer}>
          <PrimaryButton 
            title="Submit Attendance" 
            onPress={handleSave} 
            style={styles.submitBtn}
          />
        </View>
      </View>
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
    padding: 20,
  },
  header: {
    marginBottom: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: NEUTRAL_900,
  },
  subtitle: {
    fontSize: 14,
    color: '#6B7280',
    marginTop: 4,
  },
  statsRow: {
    flexDirection: 'row',
    backgroundColor: NEUTRAL_0,
    borderRadius: 16,
    padding: 16,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  statBox: {
    flex: 1,
    alignItems: 'center',
  },
  statLabel: {
    fontSize: 12,
    color: '#6B7280',
    marginBottom: 4,
  },
  statValue: {
    fontSize: 18,
    fontWeight: 'bold',
    color: NEUTRAL_900,
  },
  listContent: {
    paddingBottom: 100,
  },
  footer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: 20,
    backgroundColor: NEUTRAL_50,
  },
  submitBtn: {
    width: '100%',
  }
});

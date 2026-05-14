import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { NEUTRAL_100, NEUTRAL_500, NEUTRAL_900, PRIMARY, SUCCESS, ERROR } from '../../utils/colors';
import { MaterialCommunityIcons } from '@expo/vector-icons';

export default function AttendanceListItem({ student, status, onToggle }) {
  return (
    <View style={styles.container}>
      <View style={styles.left}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>{student.name[0]}</Text>
        </View>
        <View style={styles.info}>
          <Text style={styles.name}>{student.name}</Text>
          <Text style={styles.roll}>Roll No: {student.rollNo}</Text>
        </View>
      </View>
      <View style={styles.right}>
        <TouchableOpacity 
          style={[styles.statusBtn, status === 'present' && styles.presentBtn]} 
          onPress={() => onToggle('present')}
        >
          <MaterialCommunityIcons 
            name={status === 'present' ? 'check-circle' : 'circle-outline'} 
            size={24} 
            color={status === 'present' ? NEUTRAL_100 : NEUTRAL_500} 
          />
        </TouchableOpacity>
        <TouchableOpacity 
          style={[styles.statusBtn, status === 'absent' && styles.absentBtn]} 
          onPress={() => onToggle('absent')}
        >
          <MaterialCommunityIcons 
            name={status === 'absent' ? 'close-circle' : 'circle-outline'} 
            size={24} 
            color={status === 'absent' ? NEUTRAL_100 : NEUTRAL_500} 
          />
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 16,
    backgroundColor: '#FFF',
    borderRadius: 12,
    marginBottom: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  left: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: NEUTRAL_100,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  avatarText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: PRIMARY,
  },
  info: {
    justifyContent: 'center',
  },
  name: {
    fontSize: 16,
    fontWeight: 'bold',
    color: NEUTRAL_900,
  },
  roll: {
    fontSize: 12,
    color: NEUTRAL_500,
    marginTop: 2,
  },
  right: {
    flexDirection: 'row',
    gap: 8,
  },
  statusBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: NEUTRAL_100,
  },
  presentBtn: {
    backgroundColor: SUCCESS,
  },
  absentBtn: {
    backgroundColor: ERROR,
  },
});

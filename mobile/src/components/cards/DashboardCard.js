import React from 'react';
import { View, Text, StyleSheet, Dimensions } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { NEUTRAL_0, NEUTRAL_500, PRIMARY } from '../../utils/colors';

const { width } = Dimensions.get('window');
const CARD_WIDTH = (width - 44) / 2;

export default function DashboardCard({ title, value, change, icon, color }) {
  return (
    <View style={[styles.card, { borderLeftColor: color || PRIMARY }]}>
      <View style={styles.header}>
        <View style={[styles.iconContainer, { backgroundColor: (color || PRIMARY) + '15' }]}>
          <MaterialCommunityIcons name={icon} size={24} color={color || PRIMARY} />
        </View>
        {change && (
          <View style={styles.changeContainer}>
            <Text style={styles.changeText}>{change}</Text>
          </View>
        )}
      </View>
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.value}>{value}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    width: CARD_WIDTH,
    backgroundColor: NEUTRAL_0,
    borderRadius: 16,
    padding: 16,
    borderLeftWidth: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 3,
    marginBottom: 12,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  iconContainer: {
    width: 40,
    height: 40,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    fontSize: 12,
    color: NEUTRAL_500,
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  value: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#111827',
    marginTop: 4,
  },
  changeContainer: {
    backgroundColor: '#E8F5E9',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
  },
  changeText: {
    fontSize: 10,
    color: '#34C759',
    fontWeight: 'bold',
  },
});

import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { NEUTRAL_0, NEUTRAL_500, NEUTRAL_900, SUCCESS, ERROR, WARNING } from '../../utils/colors';

export default function FeeCard({ title, amount, status, date }) {
  const getStatusColor = () => {
    switch (status.toLowerCase()) {
      case 'paid': return SUCCESS;
      case 'pending': return WARNING;
      case 'overdue': return ERROR;
      default: return NEUTRAL_500;
    }
  };

  return (
    <View style={styles.card}>
      <View style={styles.header}>
        <Text style={styles.title}>{title}</Text>
        <View style={[styles.statusBadge, { backgroundColor: getStatusColor() + '15' }]}>
          <Text style={[styles.statusText, { color: getStatusColor() }]}>{status}</Text>
        </View>
      </View>
      <View style={styles.content}>
        <Text style={styles.amount}>₹{amount}</Text>
        <Text style={styles.date}>Due: {date}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: NEUTRAL_0,
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  title: {
    fontSize: 15,
    fontWeight: 'bold',
    color: NEUTRAL_900,
  },
  statusBadge: {
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 4,
  },
  statusText: {
    fontSize: 11,
    fontWeight: 'bold',
    textTransform: 'uppercase',
  },
  content: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'baseline',
  },
  amount: {
    fontSize: 18,
    fontWeight: 'bold',
    color: NEUTRAL_900,
  },
  date: {
    fontSize: 12,
    color: NEUTRAL_500,
  },
});

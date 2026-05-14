import React from 'react';
import { View, Text, StyleSheet, FlatList, SafeAreaView, TouchableOpacity } from 'react-native';
import FeeCard from '../../components/cards/FeeCard';
import PrimaryButton from '../../components/buttons/PrimaryButton';
import { NEUTRAL_50, NEUTRAL_0, NEUTRAL_900, PRIMARY } from '../../utils/colors';

export default function FeeStatusScreen() {
  const feeHistory = [
    { id: '1', title: 'Tuition Fee - May 2026', amount: '2,500', status: 'Pending', date: '15 May 2026' },
    { id: '2', title: 'Transport Fee - May 2026', amount: '1,200', status: 'Pending', date: '15 May 2026' },
    { id: '3', title: 'Lab Fee - Term 1', amount: '1,500', status: 'Paid', date: '10 Apr 2026' },
    { id: '4', title: 'Tuition Fee - Apr 2026', amount: '2,500', status: 'Paid', date: '10 Apr 2026' },
  ];

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <View style={styles.header}>
          <Text style={styles.title}>Fee Management</Text>
          <Text style={styles.subtitle}>Manage and pay your child's school fees</Text>
        </View>

        <View style={styles.summaryCard}>
          <View style={styles.summaryItem}>
            <Text style={styles.summaryLabel}>Total Due</Text>
            <Text style={styles.summaryValue}>₹3,700</Text>
          </View>
          <View style={[styles.summaryItem, { borderLeftWidth: 1, borderLeftColor: '#EEE' }]}>
            <Text style={styles.summaryLabel}>Next Due Date</Text>
            <Text style={styles.summaryValue}>15 May</Text>
          </View>
        </View>

        <Text style={styles.sectionTitle}>Payment History</Text>
        <FlatList
          data={feeHistory}
          keyExtractor={item => item.id}
          renderItem={({ item }) => <FeeCard {...item} />}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
        />

        <View style={styles.footer}>
          <PrimaryButton title="Pay Now" onPress={() => console.log('Pay')} />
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
    marginBottom: 24,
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
  summaryCard: {
    flexDirection: 'row',
    backgroundColor: NEUTRAL_0,
    borderRadius: 16,
    padding: 20,
    marginBottom: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  summaryItem: {
    flex: 1,
    alignItems: 'center',
  },
  summaryLabel: {
    fontSize: 12,
    color: '#6B7280',
    marginBottom: 4,
  },
  summaryValue: {
    fontSize: 18,
    fontWeight: 'bold',
    color: PRIMARY,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: NEUTRAL_900,
    marginBottom: 16,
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
});

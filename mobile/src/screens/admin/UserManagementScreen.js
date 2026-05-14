import React, { useState } from 'react';
import { View, Text, StyleSheet, FlatList, SafeAreaView, TextInput, TouchableOpacity } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import UserCard from '../../components/cards/UserCard';
import { PRIMARY, NEUTRAL_50, NEUTRAL_0, NEUTRAL_900, NEUTRAL_500 } from '../../utils/colors';

export default function UserManagementScreen() {
  const [search, setSearch] = useState('');
  const [students, setStudents] = useState([
    { id: '1', name: 'John Doe', class: 'X-A', rollNo: '101' },
    { id: '2', name: 'Jane Smith', class: 'X-A', rollNo: '102' },
    { id: '3', name: 'Michael Brown', class: 'X-B', rollNo: '201' },
    { id: '4', name: 'Emily Davis', class: 'X-B', rollNo: '202' },
    { id: '5', name: 'Chris Wilson', class: 'XI-A', rollNo: '101' },
  ]);

  const filteredStudents = students.filter(s => 
    s.name.toLowerCase().includes(search.toLowerCase()) || 
    s.rollNo.includes(search)
  );

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <View style={styles.header}>
          <Text style={styles.title}>Student Management</Text>
          <TouchableOpacity style={styles.addBtn}>
            <MaterialCommunityIcons name="plus" size={24} color="#FFF" />
          </TouchableOpacity>
        </View>

        <View style={styles.searchContainer}>
          <MaterialCommunityIcons name="magnify" size={20} color={NEUTRAL_500} style={styles.searchIcon} />
          <TextInput
            style={styles.searchInput}
            placeholder="Search by name or roll number"
            value={search}
            onChangeText={setSearch}
            placeholderTextColor={NEUTRAL_500}
          />
        </View>

        <FlatList
          data={filteredStudents}
          keyExtractor={item => item.id}
          renderItem={({ item }) => (
            <UserCard user={item} onPress={() => console.log('Edit student', item.id)} />
          )}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
          ListEmptyComponent={
            <View style={styles.emptyState}>
              <MaterialCommunityIcons name="account-search-outline" size={64} color={NEUTRAL_500} />
              <Text style={styles.emptyText}>No students found</Text>
            </View>
          }
        />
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
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: NEUTRAL_900,
  },
  addBtn: {
    width: 44,
    height: 44,
    borderRadius: 12,
    backgroundColor: PRIMARY,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: PRIMARY,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 4,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: NEUTRAL_0,
    borderRadius: 12,
    paddingHorizontal: 12,
    marginBottom: 20,
    height: 50,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  searchIcon: {
    marginRight: 8,
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
    color: NEUTRAL_900,
  },
  listContent: {
    paddingBottom: 20,
  },
  emptyState: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 100,
  },
  emptyText: {
    fontSize: 16,
    color: NEUTRAL_500,
    marginTop: 12,
  },
});

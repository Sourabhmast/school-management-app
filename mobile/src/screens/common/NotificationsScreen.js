import React, { useState } from 'react';
import { View, Text, StyleSheet, FlatList, SafeAreaView, TouchableOpacity } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { NEUTRAL_50, NEUTRAL_0, NEUTRAL_900, NEUTRAL_500, PRIMARY } from '../../utils/colors';

const NoticeItem = ({ notice }) => (
  <View style={styles.noticeCard}>
    <View style={styles.noticeHeader}>
      <View style={styles.typeTag}>
        <Text style={styles.typeText}>{notice.type}</Text>
      </View>
      <Text style={styles.time}>{notice.time}</Text>
    </View>
    <Text style={styles.noticeTitle}>{notice.title}</Text>
    <Text style={styles.noticeBody}>{notice.body}</Text>
  </View>
);

export default function NotificationsScreen() {
  const [notices, setNotices] = useState([
    {
      id: '1',
      type: 'Urgent',
      title: 'Annual Sports Day Postponed',
      body: 'Due to unforeseen weather conditions, the annual sports day has been postponed to 25th May.',
      time: '2 hours ago'
    },
    {
      id: '2',
      type: 'Notice',
      title: 'Exam Schedule Released',
      body: 'Final exam schedule for Class X and XII has been uploaded to the student portal.',
      time: '1 day ago'
    },
    {
      id: '3',
      type: 'Holiday',
      title: 'Summer Vacation Notice',
      body: 'School will remain closed for summer vacation from 1st June to 30th June.',
      time: '3 days ago'
    }
  ]);

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <View style={styles.header}>
          <Text style={styles.title}>Notices & Alerts</Text>
        </View>

        <FlatList
          data={notices}
          keyExtractor={item => item.id}
          renderItem={({ item }) => <NoticeItem notice={item} />}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
          ListEmptyComponent={
            <View style={styles.emptyState}>
              <MaterialCommunityIcons name="bell-off-outline" size={64} color={NEUTRAL_500} />
              <Text style={styles.emptyText}>No notices for you</Text>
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
    marginBottom: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: NEUTRAL_900,
  },
  listContent: {
    paddingBottom: 20,
  },
  noticeCard: {
    backgroundColor: NEUTRAL_0,
    borderRadius: 16,
    padding: 16,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
    borderLeftWidth: 4,
    borderLeftColor: PRIMARY,
  },
  noticeHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  typeTag: {
    backgroundColor: PRIMARY + '15',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 4,
  },
  typeText: {
    fontSize: 10,
    fontWeight: 'bold',
    color: PRIMARY,
    textTransform: 'uppercase',
  },
  time: {
    fontSize: 12,
    color: NEUTRAL_500,
  },
  noticeTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: NEUTRAL_900,
    marginBottom: 4,
  },
  noticeBody: {
    fontSize: 14,
    color: '#4B5563',
    lineHeight: 20,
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

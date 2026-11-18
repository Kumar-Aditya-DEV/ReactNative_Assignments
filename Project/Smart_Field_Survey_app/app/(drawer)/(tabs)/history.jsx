import React, { useState } from 'react';
import { View, Text, StyleSheet, FlatList, Pressable, TextInput, Alert, SafeAreaView } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useSurvey } from '../../context/SurveyContext';
import { Palette, CardShadow } from '@/constants/theme';

export default function HistoryScreen() {
  const router = useRouter();
  const { surveys, deleteSurvey, toggleSurveyStatus } = useSurvey();
  const [searchQuery, setSearchQuery] = useState('');
  const [priorityFilter, setPriorityFilter] = useState('All');
  const [statusFilter, setStatusFilter] = useState('All');

  const handleDelete = (id) => {
    Alert.alert(
      'Delete Survey',
      'Are you sure you want to delete this survey?',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Delete', style: 'destructive', onPress: () => deleteSurvey(id) },
      ]
    );
  };

  const filteredSurveys = surveys.filter((survey) => {
    const matchesSearch =
      survey.siteName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      survey.clientName.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesPriority = priorityFilter === 'All' || survey.priority === priorityFilter;
    const surveyStatus = survey.status || 'Pending';
    const matchesStatus = statusFilter === 'All' || surveyStatus === statusFilter;

    return matchesSearch && matchesPriority && matchesStatus;
  });

  const renderSurveyItem = ({ item }) => {
    const isCompleted = item.status === 'Completed';
    return (
      <View style={styles.card}>
        <View style={styles.cardHeader}>
          <Text style={styles.siteName}>{item.siteName}</Text>
          <View style={[styles.priorityBadge, styles[`priority${item.priority}`]]}>
            <Text style={[styles.priorityText, styles[`priorityText${item.priority}`]]}>
              {item.priority}
            </Text>
          </View>
        </View>
        <Text style={styles.clientName}>Client: {item.clientName}</Text>
        <View style={styles.metaRow}>
          <Text style={styles.dateText}>Date: {item.date}</Text>
          <Pressable
            style={[styles.statusChip, isCompleted ? styles.statusCompleted : styles.statusPending]}
            onPress={() => toggleSurveyStatus(item.id)}
          >
            <Ionicons
              name={isCompleted ? 'checkmark-circle' : 'ellipse-outline'}
              size={14}
              color={isCompleted ? Palette.success : Palette.warning}
            />
            <Text
              style={[
                styles.statusChipText,
                { color: isCompleted ? Palette.success : Palette.warning },
              ]}
            >
              {isCompleted ? 'Completed' : 'Pending'}
            </Text>
          </Pressable>
        </View>

        <View style={styles.actionRow}>
          <Pressable
            style={styles.editButton}
            onPress={() => router.push({ pathname: '/(drawer)/(tabs)/new-survey', params: { editId: item.id } })}
          >
            <Text style={styles.editButtonText}>Edit</Text>
          </Pressable>
          <Pressable
            style={styles.viewButton}
            onPress={() => router.push({ pathname: '/survey-details', params: { id: item.id } })}
          >
            <Text style={styles.viewButtonText}>Details</Text>
          </Pressable>
          <Pressable style={styles.deleteButton} onPress={() => handleDelete(item.id)}>
            <Text style={styles.deleteButtonText}>Delete</Text>
          </Pressable>
        </View>
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <View style={styles.searchBox}>
          <Ionicons name="search-outline" size={18} color={Palette.textMuted} />
          <TextInput
            style={styles.searchInput}
            placeholder="Search by site or client..."
            placeholderTextColor={Palette.textMuted}
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
        </View>
        <View style={styles.filterRow}>
          <Text style={styles.filterLabel}>Priority:</Text>
          {['All', 'Low', 'Normal', 'High'].map((p) => (
            <Pressable
              key={p}
              style={[styles.filterChip, priorityFilter === p && styles.filterChipActive]}
              onPress={() => setPriorityFilter(p)}
            >
              <Text style={[styles.filterChipText, priorityFilter === p && styles.filterChipTextActive]}>
                {p}
              </Text>
            </Pressable>
          ))}
        </View>
        <View style={[styles.filterRow, { marginTop: 6 }]}>
          <Text style={styles.filterLabel}>Status:</Text>
          {['All', 'Completed', 'Pending'].map((st) => (
            <Pressable
              key={st}
              style={[styles.filterChip, statusFilter === st && styles.filterChipActive]}
              onPress={() => setStatusFilter(st)}
            >
              <Text style={[styles.filterChipText, statusFilter === st && styles.filterChipTextActive]}>
                {st}
              </Text>
            </Pressable>
          ))}
        </View>
      </View>

      {filteredSurveys.length === 0 ? (
        <View style={styles.emptyContainer}>
          <Ionicons name="folder-open-outline" size={44} color={Palette.textMuted} />
          <Text style={styles.emptyText}>No surveys found</Text>
        </View>
      ) : (
        <FlatList
          data={filteredSurveys}
          keyExtractor={(item) => item.id}
          renderItem={renderSurveyItem}
          contentContainerStyle={styles.listContent}
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Palette.background,
  },
  header: {
    padding: 16,
    backgroundColor: Palette.surface,
    borderBottomWidth: 1,
    borderBottomColor: Palette.border,
  },
  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Palette.surfaceSubtle,
    borderWidth: 1,
    borderColor: Palette.border,
    borderRadius: 12,
    paddingHorizontal: 12,
    marginBottom: 12,
    gap: 8,
  },
  searchInput: {
    flex: 1,
    paddingVertical: 11,
    fontSize: 15,
    color: Palette.text,
  },
  filterRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
  },
  filterLabel: {
    marginRight: 8,
    fontWeight: '700',
    fontSize: 13,
    color: Palette.textSecondary,
  },
  filterChip: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 999,
    backgroundColor: Palette.surfaceSubtle,
    borderWidth: 1,
    borderColor: Palette.border,
    marginRight: 8,
    marginBottom: 4,
  },
  filterChipActive: {
    backgroundColor: Palette.primary,
    borderColor: Palette.primary,
  },
  filterChipText: {
    fontSize: 12,
    fontWeight: '600',
    color: Palette.textSecondary,
  },
  filterChipTextActive: {
    color: '#FFFFFF',
    fontWeight: '700',
  },
  listContent: {
    padding: 16,
    paddingBottom: 110,
  },
  card: {
    backgroundColor: Palette.surface,
    padding: 16,
    borderRadius: 16,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: Palette.border,
    ...CardShadow,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  siteName: {
    fontSize: 17,
    fontWeight: '700',
    color: Palette.text,
    flex: 1,
  },
  priorityBadge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
    marginLeft: 8,
  },
  priorityHigh: {
    backgroundColor: Palette.priorityHighBg,
  },
  priorityNormal: {
    backgroundColor: Palette.priorityNormalBg,
  },
  priorityLow: {
    backgroundColor: Palette.priorityLowBg,
  },
  priorityText: {
    fontSize: 11,
    fontWeight: '700',
  },
  priorityTextHigh: {
    color: Palette.priorityHighText,
  },
  priorityTextNormal: {
    color: Palette.priorityNormalText,
  },
  priorityTextLow: {
    color: Palette.priorityLowText,
  },
  clientName: {
    fontSize: 14,
    color: Palette.textSecondary,
    marginBottom: 4,
  },
  dateText: {
    fontSize: 13,
    color: Palette.textMuted,
  },
  metaRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  statusChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
  },
  statusCompleted: {
    backgroundColor: '#DCFCE7',
  },
  statusPending: {
    backgroundColor: '#FEF3C7',
  },
  statusChipText: {
    fontSize: 12,
    fontWeight: '700',
  },
  actionRow: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    borderTopWidth: 1,
    borderTopColor: Palette.border,
    paddingTop: 12,
    gap: 8,
  },
  editButton: {
    backgroundColor: Palette.primarySurface,
    borderWidth: 1,
    borderColor: Palette.primaryLight,
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 10,
  },
  editButtonText: {
    color: Palette.primaryDark,
    fontWeight: '700',
    fontSize: 13,
  },
  viewButton: {
    backgroundColor: Palette.primary,
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 10,
  },
  viewButtonText: {
    color: '#FFFFFF',
    fontWeight: '700',
    fontSize: 13,
  },
  deleteButton: {
    backgroundColor: Palette.priorityHighBg,
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 10,
  },
  deleteButtonText: {
    color: Palette.danger,
    fontWeight: '700',
    fontSize: 13,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 10,
  },
  emptyText: {
    fontSize: 16,
    color: Palette.textMuted,
    fontWeight: '600',
  },
});

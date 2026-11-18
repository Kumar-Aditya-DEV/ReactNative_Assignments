import React from 'react';
import { View, Text, StyleSheet, ScrollView, SafeAreaView, Pressable } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useSurvey } from './context/SurveyContext';
import { Palette, CardShadow } from '@/constants/theme';

export default function SurveyDetailsScreen() {
  const { id } = useLocalSearchParams();
  const { surveys, toggleSurveyStatus } = useSurvey();
  const router = useRouter();

  const survey = surveys.find((s) => s.id === id);

  if (!survey) {
    return (
      <SafeAreaView style={styles.centerContainer}>
        <Text style={styles.errorText}>Survey not found.</Text>
        <Pressable style={styles.button} onPress={() => router.back()}>
          <Text style={styles.buttonText}>Go Back</Text>
        </Pressable>
      </SafeAreaView>
    );
  }

  const isCompleted = survey.status === 'Completed';

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.card}>
          <Text style={styles.sectionTitle}>Survey Details</Text>
          <View style={styles.row}>
            <Text style={styles.label}>Survey ID</Text>
            <Text style={styles.value}>{survey.id}</Text>
          </View>
          <View style={styles.row}>
            <Text style={styles.label}>Site Name</Text>
            <Text style={styles.value}>{survey.siteName}</Text>
          </View>
          <View style={styles.row}>
            <Text style={styles.label}>Client Name</Text>
            <Text style={styles.value}>{survey.clientName}</Text>
          </View>
          <View style={styles.row}>
            <Text style={styles.label}>Priority</Text>
            <Text style={styles.value}>{survey.priority}</Text>
          </View>
          <View style={styles.row}>
            <Text style={styles.label}>Status</Text>
            <Text style={[styles.value, { color: isCompleted ? Palette.success : Palette.warning }]}>
              {survey.status || 'Pending'}
            </Text>
          </View>
          <View style={styles.row}>
            <Text style={styles.label}>Date</Text>
            <Text style={styles.value}>{survey.date}</Text>
          </View>
          <View style={styles.rowCol}>
            <Text style={styles.label}>Description / Notes</Text>
            <Text style={styles.valueNote}>{survey.description || 'N/A'}</Text>
          </View>
        </View>

        <View style={styles.actionsStack}>
          <Pressable
            style={[styles.primaryActionButton, isCompleted && { backgroundColor: Palette.warning }]}
            onPress={() => toggleSurveyStatus(survey.id)}
          >
            <Text style={styles.buttonText}>
              {isCompleted ? 'Mark as Pending' : 'Mark as Completed'}
            </Text>
          </Pressable>

          <Pressable
            style={styles.secondaryActionButton}
            onPress={() => router.push({ pathname: '/(drawer)/(tabs)/new-survey', params: { editId: survey.id } })}
          >
            <Text style={styles.backButtonText}>Edit Survey</Text>
          </Pressable>

          <Pressable style={styles.backButton} onPress={() => router.back()}>
            <Text style={styles.backButtonText}>Back to History</Text>
          </Pressable>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Palette.background,
  },
  centerContainer: {
    flex: 1,
    backgroundColor: Palette.background,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  content: {
    padding: 18,
  },
  card: {
    backgroundColor: Palette.surface,
    borderRadius: 18,
    padding: 18,
    marginBottom: 18,
    borderWidth: 1,
    borderColor: Palette.border,
    ...CardShadow,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '800',
    marginBottom: 16,
    color: Palette.text,
    borderBottomWidth: 1,
    borderBottomColor: Palette.border,
    paddingBottom: 10,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  rowCol: {
    flexDirection: 'column',
    marginTop: 8,
  },
  label: {
    fontWeight: '600',
    color: Palette.textSecondary,
    fontSize: 15,
  },
  value: {
    fontSize: 15,
    fontWeight: '600',
    color: Palette.text,
    flex: 1,
    textAlign: 'right',
  },
  valueNote: {
    fontSize: 15,
    color: Palette.text,
    marginTop: 6,
    lineHeight: 22,
  },
  button: {
    backgroundColor: Palette.primary,
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 12,
  },
  buttonText: {
    color: '#FFFFFF',
    fontWeight: '700',
  },
  actionsStack: {
    gap: 10,
  },
  primaryActionButton: {
    backgroundColor: Palette.primary,
    padding: 16,
    borderRadius: 14,
    alignItems: 'center',
  },
  secondaryActionButton: {
    backgroundColor: Palette.primarySurface,
    padding: 16,
    borderRadius: 14,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: Palette.primaryLight,
  },
  backButton: {
    backgroundColor: Palette.surface,
    padding: 16,
    borderRadius: 14,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: Palette.primary,
  },
  backButtonText: {
    color: Palette.primary,
    fontSize: 15,
    fontWeight: '700',
  },
  errorText: {
    fontSize: 18,
    color: Palette.danger,
    marginBottom: 16,
  },
});

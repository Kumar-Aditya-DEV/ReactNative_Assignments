import React from 'react';
import { View, Text, StyleSheet, ScrollView, Pressable, Alert, SafeAreaView } from 'react-native';
import { useRouter } from 'expo-router';
import { useSurvey } from './context/SurveyContext';
import { Palette, CardShadow } from '@/constants/theme';

export default function SurveyPreviewScreen() {
  const router = useRouter();
  const { currentDraft, addSurvey, updateSurvey, setCurrentDraft, currentPhoto, currentLocation, currentContact } = useSurvey();

  if (!currentDraft) {
    return (
      <SafeAreaView style={styles.centerContainer}>
        <Text style={styles.errorText}>No survey draft found.</Text>
        <Pressable style={styles.button} onPress={() => router.back()}>
          <Text style={styles.buttonText}>Go Back</Text>
        </Pressable>
      </SafeAreaView>
    );
  }

  const isEditing = Boolean(currentDraft.id);

  const handleSubmit = () => {
    if (isEditing) {
      updateSurvey(currentDraft.id, currentDraft);
    } else {
      addSurvey(currentDraft);
    }
    setCurrentDraft(null);
    Alert.alert(
      'Success',
      isEditing ? 'Survey updated successfully!' : 'Survey submitted successfully!',
      [{ text: 'OK', onPress: () => router.navigate('/(drawer)/(tabs)/history') }]
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.card}>
          <Text style={styles.sectionTitle}>{isEditing ? 'Review Changes' : 'Survey Details'}</Text>
          <View style={styles.row}>
            <Text style={styles.label}>Site Name</Text>
            <Text style={styles.value}>{currentDraft.siteName}</Text>
          </View>
          <View style={styles.row}>
            <Text style={styles.label}>Client Name</Text>
            <Text style={styles.value}>{currentDraft.clientName}</Text>
          </View>
          <View style={styles.row}>
            <Text style={styles.label}>Priority</Text>
            <Text style={styles.value}>{currentDraft.priority}</Text>
          </View>
          <View style={styles.row}>
            <Text style={styles.label}>Status</Text>
            <Text style={styles.value}>{currentDraft.status || 'Pending'}</Text>
          </View>
          <View style={styles.row}>
            <Text style={styles.label}>Date</Text>
            <Text style={styles.value}>{currentDraft.date}</Text>
          </View>
          <View style={styles.rowCol}>
            <Text style={styles.label}>Description / Notes</Text>
            <Text style={styles.valueNote}>{currentDraft.description || 'N/A'}</Text>
          </View>
        </View>

        <View style={styles.card}>
          <Text style={styles.sectionTitle}>Attachments</Text>
          <Text style={currentPhoto ? styles.value : styles.placeholderText}>
            Photo: {currentPhoto ? 'Captured' : 'No Photo Attached'}
          </Text>
          <Text style={currentLocation ? styles.value : styles.placeholderText}>
            Location:{' '}
            {currentLocation
              ? `Lat: ${currentLocation.coords.latitude.toFixed(4)}, Lon: ${currentLocation.coords.longitude.toFixed(4)}`
              : 'No Location Attached'}
          </Text>
          <Text style={currentContact ? styles.value : styles.placeholderText}>
            Contact: {currentContact ? currentContact.name : 'No Contact Attached'}
          </Text>
        </View>

        <View style={styles.buttonRow}>
          <Pressable style={[styles.button, styles.editButton]} onPress={() => router.back()}>
            <Text style={styles.editButtonText}>Edit Survey</Text>
          </Pressable>
          <Pressable style={[styles.button, styles.submitButton]} onPress={handleSubmit}>
            <Text style={styles.buttonText}>{isEditing ? 'Save Updates' : 'Submit Survey'}</Text>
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
    marginBottom: 16,
    borderWidth: 1,
    borderColor: Palette.border,
    ...CardShadow,
  },
  sectionTitle: {
    fontSize: 19,
    fontWeight: '800',
    marginBottom: 12,
    color: Palette.text,
    borderBottomWidth: 1,
    borderBottomColor: Palette.border,
    paddingBottom: 8,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 10,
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
  },
  valueNote: {
    fontSize: 15,
    color: Palette.text,
    marginTop: 4,
    lineHeight: 22,
  },
  placeholderText: {
    color: Palette.textMuted,
    fontStyle: 'italic',
    marginBottom: 6,
  },
  buttonRow: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 8,
  },
  button: {
    flex: 1,
    padding: 16,
    borderRadius: 14,
    alignItems: 'center',
    backgroundColor: Palette.primary,
  },
  editButton: {
    backgroundColor: Palette.surface,
    borderWidth: 1,
    borderColor: Palette.primary,
  },
  submitButton: {
    backgroundColor: Palette.primary,
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '700',
  },
  editButtonText: {
    color: Palette.primary,
    fontSize: 15,
    fontWeight: '700',
  },
  errorText: {
    fontSize: 18,
    color: Palette.danger,
    marginBottom: 20,
  },
});

import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, TextInput, Pressable, Alert, SafeAreaView } from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useSurvey } from '../../context/SurveyContext';
import { Palette, CardShadow } from '@/constants/theme';

export default function NewSurveyScreen() {
  const router = useRouter();
  const { editId } = useLocalSearchParams();
  const { surveys, setCurrentDraft, currentPhoto, currentLocation, currentContact } = useSurvey();

  const [siteName, setSiteName] = useState('');
  const [clientName, setClientName] = useState('');
  const [description, setDescription] = useState('');
  const [priority, setPriority] = useState('Normal');
  const [status, setStatus] = useState('Pending');
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);

  useEffect(() => {
    if (editId) {
      const existing = surveys.find((s) => s.id === editId);
      if (existing) {
        setSiteName(existing.siteName || '');
        setClientName(existing.clientName || '');
        setDescription(existing.description || '');
        setPriority(existing.priority || 'Normal');
        setStatus(existing.status || 'Pending');
        setDate(existing.date || new Date().toISOString().split('T')[0]);
      }
    }
  }, [editId, surveys]);

  const handleSubmit = () => {
    if (!siteName.trim()) {
      Alert.alert('Validation Error', 'Site Name is required');
      return;
    }
    if (!clientName.trim()) {
      Alert.alert('Validation Error', 'Client Name is required');
      return;
    }

    setCurrentDraft({
      id: editId ? String(editId) : undefined,
      siteName: siteName.trim(),
      clientName: clientName.trim(),
      description: description.trim(),
      priority,
      status,
      date,
    });

    router.push('/survey-preview');
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <Text style={styles.headerTitle}>{editId ? 'Edit Survey' : 'Create New Survey'}</Text>
        <Text style={styles.headerSubtitle}>
          {editId ? 'Update survey fields and review changes' : 'Capture site details, priority, and field evidence'}
        </Text>

        <View style={styles.formCard}>
          <View style={styles.formGroup}>
            <Text style={styles.label}>Site Name *</Text>
            <TextInput
              style={styles.input}
              placeholder="Enter site name"
              placeholderTextColor={Palette.textMuted}
              value={siteName}
              onChangeText={setSiteName}
            />
          </View>

          <View style={styles.formGroup}>
            <Text style={styles.label}>Client Name *</Text>
            <TextInput
              style={styles.input}
              placeholder="Enter client name"
              placeholderTextColor={Palette.textMuted}
              value={clientName}
              onChangeText={setClientName}
            />
          </View>

          <View style={styles.formGroup}>
            <Text style={styles.label}>Description</Text>
            <TextInput
              style={[styles.input, styles.textArea]}
              placeholder="Enter site observations or notes"
              placeholderTextColor={Palette.textMuted}
              value={description}
              onChangeText={setDescription}
              multiline
              numberOfLines={4}
            />
          </View>

          <View style={styles.formGroup}>
            <Text style={styles.label}>Priority</Text>
            <View style={styles.priorityContainer}>
              {['Low', 'Normal', 'High'].map((p) => (
                <Pressable
                  key={p}
                  style={[styles.priorityButton, priority === p && styles.priorityButtonActive]}
                  onPress={() => setPriority(p)}
                >
                  <Text style={[styles.priorityText, priority === p && styles.priorityTextActive]}>{p}</Text>
                </Pressable>
              ))}
            </View>
          </View>

          <View style={styles.formGroup}>
            <Text style={styles.label}>Survey Status</Text>
            <View style={styles.priorityContainer}>
              {['Pending', 'Completed'].map((st) => (
                <Pressable
                  key={st}
                  style={[styles.priorityButton, status === st && styles.priorityButtonActive]}
                  onPress={() => setStatus(st)}
                >
                  <Text style={[styles.priorityText, status === st && styles.priorityTextActive]}>{st}</Text>
                </Pressable>
              ))}
            </View>
          </View>

          <View style={[styles.formGroup, { marginBottom: 0 }]}>
            <Text style={styles.label}>Date</Text>
            <TextInput
              style={styles.input}
              value={date}
              onChangeText={setDate}
              placeholder="YYYY-MM-DD"
              placeholderTextColor={Palette.textMuted}
            />
          </View>
        </View>

        <View style={styles.formCard}>
          <Text style={styles.label}>Field Attachments</Text>
          <Pressable style={styles.attachmentButton} onPress={() => router.push('/(drawer)/camera')}>
            <View style={styles.attachmentIconBox}>
              <Ionicons name="camera-outline" size={20} color={Palette.primary} />
            </View>
            <Text style={styles.attachmentText}>
              {currentPhoto ? 'Photo Attached (Tap to change)' : 'Add Photo Evidence'}
            </Text>
            <Ionicons name="chevron-forward" size={18} color={Palette.textMuted} />
          </Pressable>

          <Pressable style={styles.attachmentButton} onPress={() => router.push('/(drawer)/location')}>
            <View style={styles.attachmentIconBox}>
              <Ionicons name="location-outline" size={20} color={Palette.primary} />
            </View>
            <Text style={styles.attachmentText}>
              {currentLocation ? 'Location Attached (Tap to change)' : 'Attach GPS Location'}
            </Text>
            <Ionicons name="chevron-forward" size={18} color={Palette.textMuted} />
          </Pressable>

          <Pressable
            style={[styles.attachmentButton, { marginBottom: 0 }]}
            onPress={() => router.push('/(drawer)/contacts')}
          >
            <View style={styles.attachmentIconBox}>
              <Ionicons name="person-outline" size={20} color={Palette.primary} />
            </View>
            <Text style={styles.attachmentText}>
              {currentContact ? `${currentContact.name} Attached` : 'Attach Site Contact'}
            </Text>
            <Ionicons name="chevron-forward" size={18} color={Palette.textMuted} />
          </Pressable>
        </View>

        <Pressable
          style={({ pressed }) => [
            styles.submitButton,
            pressed && { opacity: 0.9, transform: [{ scale: 0.99 }] },
          ]}
          onPress={handleSubmit}
        >
          <Text style={styles.submitButtonText}>Continue to Preview</Text>
          <Ionicons name="arrow-forward" size={20} color="#FFFFFF" />
        </Pressable>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Palette.background,
  },
  scrollContent: {
    padding: 18,
    paddingBottom: 110,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: '800',
    color: Palette.text,
    marginBottom: 4,
  },
  headerSubtitle: {
    fontSize: 14,
    color: Palette.textMuted,
    marginBottom: 18,
  },
  formCard: {
    backgroundColor: Palette.surface,
    borderRadius: 18,
    padding: 16,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: Palette.border,
    ...CardShadow,
  },
  formGroup: {
    marginBottom: 16,
  },
  label: {
    fontSize: 14,
    marginBottom: 8,
    color: Palette.text,
    fontWeight: '700',
  },
  input: {
    backgroundColor: Palette.surfaceSubtle,
    borderWidth: 1,
    borderColor: Palette.border,
    borderRadius: 12,
    padding: 12,
    fontSize: 15,
    color: Palette.text,
  },
  textArea: {
    height: 100,
    textAlignVertical: 'top',
  },
  priorityContainer: {
    flexDirection: 'row',
    gap: 8,
  },
  priorityButton: {
    flex: 1,
    paddingVertical: 11,
    borderWidth: 1,
    borderColor: Palette.border,
    backgroundColor: Palette.surfaceSubtle,
    borderRadius: 12,
    alignItems: 'center',
  },
  priorityButtonActive: {
    backgroundColor: Palette.primary,
    borderColor: Palette.primary,
  },
  priorityText: {
    color: Palette.textSecondary,
    fontWeight: '700',
    fontSize: 14,
  },
  priorityTextActive: {
    color: '#FFFFFF',
  },
  submitButton: {
    backgroundColor: Palette.primary,
    padding: 16,
    borderRadius: 14,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    marginTop: 4,
    ...CardShadow,
  },
  submitButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
    letterSpacing: 0.3,
  },
  attachmentButton: {
    backgroundColor: Palette.surfaceSubtle,
    padding: 12,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: Palette.border,
    marginBottom: 10,
    alignItems: 'center',
    flexDirection: 'row',
  },
  attachmentIconBox: {
    width: 36,
    height: 36,
    borderRadius: 10,
    backgroundColor: Palette.primaryLight,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  attachmentText: {
    flex: 1,
    color: Palette.text,
    fontWeight: '600',
    fontSize: 14,
  },
});

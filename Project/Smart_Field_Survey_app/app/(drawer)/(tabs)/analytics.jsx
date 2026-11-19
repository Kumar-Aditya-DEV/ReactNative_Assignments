import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, SafeAreaView, Pressable, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import * as Clipboard from 'expo-clipboard';
import { useSurvey } from '../../context/SurveyContext';
import { Palette, CardShadow } from '@/constants/theme';

export default function AnalyticsScreen() {
  const { surveys } = useSurvey();
  const [copiedNotice, setCopiedNotice] = useState(false);

  const total = surveys.length;
  const completed = surveys.filter((s) => s.status === 'Completed').length;
  const pending = total - completed;
  const completionRate = total > 0 ? Math.round((completed / total) * 100) : 0;

  const highCount = surveys.filter((s) => s.priority === 'High').length;
  const normalCount = surveys.filter((s) => s.priority === 'Normal').length;
  const lowCount = surveys.filter((s) => s.priority === 'Low').length;

  const withPhoto = surveys.filter((s) => Boolean(s.photo)).length;
  const withLocation = surveys.filter((s) => Boolean(s.location)).length;
  const withContact = surveys.filter((s) => Boolean(s.contact)).length;

  const priorityBars = [
    { label: 'High Priority', count: highCount, color: Palette.danger, bg: Palette.priorityHighBg },
    { label: 'Normal Priority', count: normalCount, color: Palette.accent, bg: Palette.priorityNormalBg },
    { label: 'Low Priority', count: lowCount, color: Palette.success, bg: Palette.priorityLowBg },
  ];

  const handleCopySummary = async () => {
    const lines = [
      'Smart Field Survey - Analytics Report',
      `Total Surveys: ${total}`,
      `Completed: ${completed} (${completionRate}%)`,
      `Pending: ${pending}`,
      `Priority Breakdown -> High: ${highCount}, Normal: ${normalCount}, Low: ${lowCount}`,
      '',
      'Survey List:',
      ...surveys.map(
        (s, idx) => `${idx + 1}. ${s.siteName} (${s.clientName}) | ${s.priority} | ${s.status || 'Pending'} | ${s.date}`
      ),
    ];

    await Clipboard.setStringAsync(lines.join('\n'));
    setCopiedNotice(true);
    setTimeout(() => setCopiedNotice(false), 2500);
    Alert.alert('Report Copied', 'Analytics summary report copied to clipboard!');
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.headerRow}>
          <View>
            <Text style={styles.title}>Survey Analytics</Text>
            <Text style={styles.subtitle}>Live completion metrics & priority breakdown</Text>
          </View>
          <Pressable style={styles.exportButton} onPress={handleCopySummary}>
            <Ionicons name={copiedNotice ? 'checkmark-outline' : 'copy-outline'} size={18} color="#FFFFFF" />
            <Text style={styles.exportButtonText}>{copiedNotice ? 'Copied' : 'Export'}</Text>
          </Pressable>
        </View>

        {/* Completion Progress Card */}
        <View style={styles.heroCard}>
          <View style={styles.heroTop}>
            <View>
              <Text style={styles.heroLabel}>Completion Rate</Text>
              <Text style={styles.heroValue}>{completionRate}%</Text>
            </View>
            <View style={styles.heroIconCircle}>
              <Ionicons name="analytics-outline" size={28} color="#FFFFFF" />
            </View>
          </View>

          <View style={styles.progressTrack}>
            <View style={[styles.progressFill, { width: `${completionRate}%` }]} />
          </View>

          <View style={styles.kpiRow}>
            <View style={styles.kpiItem}>
              <Text style={styles.kpiNumber}>{total}</Text>
              <Text style={styles.kpiText}>Total</Text>
            </View>
            <View style={styles.kpiDivider} />
            <View style={styles.kpiItem}>
              <Text style={styles.kpiNumber}>{completed}</Text>
              <Text style={styles.kpiText}>Completed</Text>
            </View>
            <View style={styles.kpiDivider} />
            <View style={styles.kpiItem}>
              <Text style={styles.kpiNumber}>{pending}</Text>
              <Text style={styles.kpiText}>Pending</Text>
            </View>
          </View>
        </View>

        {/* Priority Breakdown */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Priority Breakdown</Text>
          {priorityBars.map((item) => {
            const pct = total > 0 ? Math.round((item.count / total) * 100) : 0;
            return (
              <View key={item.label} style={styles.barGroup}>
                <View style={styles.barHeader}>
                  <Text style={styles.barLabel}>{item.label}</Text>
                  <Text style={styles.barCount}>
                    {item.count} ({pct}%)
                  </Text>
                </View>
                <View style={[styles.barTrack, { backgroundColor: item.bg }]}>
                  <View style={[styles.barFill, { width: `${pct}%`, backgroundColor: item.color }]} />
                </View>
              </View>
            );
          })}
        </View>

        {/* Attachment Coverage */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Field Evidence Coverage</Text>
          <View style={styles.evidenceRow}>
            <View style={styles.evidenceBox}>
              <View style={[styles.evidenceIcon, { backgroundColor: Palette.primaryLight }]}>
                <Ionicons name="camera-outline" size={20} color={Palette.primary} />
              </View>
              <Text style={styles.evidenceCount}>{withPhoto}</Text>
              <Text style={styles.evidenceLabel}>Photos</Text>
            </View>
            <View style={styles.evidenceBox}>
              <View style={[styles.evidenceIcon, { backgroundColor: Palette.priorityNormalBg }]}>
                <Ionicons name="location-outline" size={20} color={Palette.accent} />
              </View>
              <Text style={styles.evidenceCount}>{withLocation}</Text>
              <Text style={styles.evidenceLabel}>GPS Pins</Text>
            </View>
            <View style={styles.evidenceBox}>
              <View style={[styles.evidenceIcon, { backgroundColor: Palette.priorityLowBg }]}>
                <Ionicons name="person-outline" size={20} color={Palette.success} />
              </View>
              <Text style={styles.evidenceCount}>{withContact}</Text>
              <Text style={styles.evidenceLabel}>Contacts</Text>
            </View>
          </View>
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
  scrollContent: {
    padding: 18,
    paddingBottom: 110,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 18,
  },
  title: {
    fontSize: 24,
    fontWeight: '800',
    color: Palette.text,
  },
  subtitle: {
    fontSize: 13,
    color: Palette.textMuted,
    marginTop: 2,
  },
  exportButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: Palette.primary,
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 12,
  },
  exportButtonText: {
    color: '#FFFFFF',
    fontWeight: '700',
    fontSize: 13,
  },
  heroCard: {
    backgroundColor: Palette.primary,
    borderRadius: 20,
    padding: 20,
    marginBottom: 16,
    ...CardShadow,
  },
  heroTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 14,
  },
  heroLabel: {
    color: Palette.primaryLight,
    fontSize: 13,
    fontWeight: '600',
  },
  heroValue: {
    color: '#FFFFFF',
    fontSize: 36,
    fontWeight: '800',
  },
  heroIconCircle: {
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: 'rgba(255, 255, 255, 0.18)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  progressTrack: {
    height: 10,
    borderRadius: 999,
    backgroundColor: 'rgba(255, 255, 255, 0.22)',
    overflow: 'hidden',
    marginBottom: 16,
  },
  progressFill: {
    height: '100%',
    borderRadius: 999,
    backgroundColor: '#5EEAD4',
  },
  kpiRow: {
    flexDirection: 'row',
    backgroundColor: 'rgba(15, 23, 42, 0.18)',
    borderRadius: 14,
    paddingVertical: 12,
  },
  kpiItem: {
    flex: 1,
    alignItems: 'center',
  },
  kpiNumber: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '800',
  },
  kpiText: {
    color: Palette.primaryLight,
    fontSize: 11,
    marginTop: 2,
  },
  kpiDivider: {
    width: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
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
  cardTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: Palette.text,
    marginBottom: 14,
  },
  barGroup: {
    marginBottom: 14,
  },
  barHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 6,
  },
  barLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: Palette.textSecondary,
  },
  barCount: {
    fontSize: 13,
    fontWeight: '700',
    color: Palette.text,
  },
  barTrack: {
    height: 10,
    borderRadius: 999,
    overflow: 'hidden',
  },
  barFill: {
    height: '100%',
    borderRadius: 999,
  },
  evidenceRow: {
    flexDirection: 'row',
    gap: 10,
  },
  evidenceBox: {
    flex: 1,
    backgroundColor: Palette.surfaceSubtle,
    borderRadius: 14,
    padding: 14,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: Palette.border,
  },
  evidenceIcon: {
    width: 38,
    height: 38,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  evidenceCount: {
    fontSize: 18,
    fontWeight: '800',
    color: Palette.text,
  },
  evidenceLabel: {
    fontSize: 12,
    color: Palette.textMuted,
    marginTop: 2,
  },
});

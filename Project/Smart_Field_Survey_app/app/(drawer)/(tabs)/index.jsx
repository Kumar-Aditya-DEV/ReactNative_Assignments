import React from 'react';
import { View, Text, StyleSheet, ScrollView, Pressable, SafeAreaView } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import userData from '../../../constants/userData.json';
import { useSurvey } from '../../context/SurveyContext';
import { Palette, CardShadow } from '@/constants/theme';

export default function DashboardScreen() {
  const router = useRouter();
  const { surveys } = useSurvey();

  const completedCount = surveys.filter((s) => s.status === 'Completed').length;
  const pendingCount = surveys.filter((s) => s.status !== 'Completed').length;
  const totalCount = surveys.length;

  const initials = userData.name
    .split(' ')
    .map((part) => part[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* Header Greeting Row */}
        <View style={styles.headerRow}>
          <View>
            <Text style={styles.greetingText}>Welcome back,</Text>
            <Text style={styles.headerTitle}>{userData.name}</Text>
            <Text style={styles.roleSubtitle}>{userData.status}</Text>
          </View>
          <Pressable style={styles.avatarBadge} onPress={() => router.push('/profile')}>
            <Text style={styles.avatarBadgeText}>{initials}</Text>
          </Pressable>
        </View>

        {/* Hero Summary Card */}
        <View style={styles.highlightCard}>
          <View style={styles.highlightTopRow}>
            <View style={styles.highlightBadge}>
              <Ionicons name="pulse-outline" size={16} color={Palette.primaryLight} />
              <Text style={styles.highlightBadgeText}>Field Overview</Text>
            </View>
            <Pressable onPress={() => router.push('/analytics')}>
              <Text style={styles.highlightDate}>View Analytics →</Text>
            </Pressable>
          </View>
          <Text style={styles.countText}>{completedCount}</Text>
          <Text style={styles.highlightLabel}>Surveys Completed</Text>
          <View style={styles.miniMetricsRow}>
            <View style={styles.miniMetric}>
              <Text style={styles.miniMetricValue}>{totalCount}</Text>
              <Text style={styles.miniMetricLabel}>Total Logged</Text>
            </View>
            <View style={styles.miniMetricDivider} />
            <View style={styles.miniMetric}>
              <Text style={styles.miniMetricValue}>{pendingCount}</Text>
              <Text style={styles.miniMetricLabel}>Pending Review</Text>
            </View>
            <View style={styles.miniMetricDivider} />
            <View style={styles.miniMetric}>
              <Text style={styles.miniMetricValue}>
                {totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0}%
              </Text>
              <Text style={styles.miniMetricLabel}>Completion</Text>
            </View>
          </View>
        </View>

        {/* Quick Action Cards */}
        <Text style={styles.sectionTitle}>Quick Actions</Text>
        <View style={styles.quickActionsContainer}>
          <Pressable
            style={({ pressed }) => [styles.actionCard, pressed && styles.cardPressed]}
            onPress={() => router.push('/new-survey')}
          >
            <View style={[styles.actionIconBadge, { backgroundColor: Palette.primaryLight }]}>
              <Ionicons name="add-circle-outline" size={28} color={Palette.primary} />
            </View>
            <Text style={styles.actionText}>New Survey</Text>
            <Text style={styles.actionSubtext}>Log site details</Text>
          </Pressable>

          <Pressable
            style={({ pressed }) => [styles.actionCard, pressed && styles.cardPressed]}
            onPress={() => router.push('/history')}
          >
            <View style={[styles.actionIconBadge, { backgroundColor: Palette.priorityNormalBg }]}>
              <Ionicons name="time-outline" size={28} color={Palette.accent} />
            </View>
            <Text style={[styles.actionText, { color: Palette.text }]}>View History</Text>
            <Text style={styles.actionSubtext}>Browse records</Text>
          </Pressable>
        </View>

        {/* Recent Survey Summary */}
        <View style={styles.sectionHeaderRow}>
          <Text style={styles.sectionTitle}>Recent Surveys</Text>
          <Pressable onPress={() => router.push('/history')}>
            <Text style={styles.seeAllText}>See All</Text>
          </Pressable>
        </View>

        {surveys.slice(0, 3).map((item) => (
          <Pressable
            key={item.id}
            style={({ pressed }) => [styles.recentCard, pressed && styles.cardPressed]}
            onPress={() => router.push({ pathname: '/survey-details', params: { id: item.id } })}
          >
            <View style={styles.recentIconContainer}>
              <Ionicons name="business-outline" size={22} color={Palette.primary} />
            </View>
            <View style={styles.recentInfo}>
              <Text style={styles.recentTitle}>{item.siteName}</Text>
              <Text style={styles.recentClient}>Client: {item.clientName}</Text>
            </View>
            <View style={styles.recentRight}>
              <View
                style={[
                  styles.priorityPill,
                  item.priority === 'High'
                    ? styles.priorityHigh
                    : item.priority === 'Low'
                    ? styles.priorityLow
                    : styles.priorityNormal,
                ]}
              >
                <Text
                  style={[
                    styles.priorityPillText,
                    item.priority === 'High'
                      ? { color: Palette.priorityHighText }
                      : item.priority === 'Low'
                      ? { color: Palette.priorityLowText }
                      : { color: Palette.priorityNormalText },
                  ]}
                >
                  {item.priority}
                </Text>
              </View>
              <Text style={styles.recentTime}>{item.date}</Text>
            </View>
          </Pressable>
        ))}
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
    marginBottom: 20,
    paddingVertical: 6,
  },
  greetingText: {
    fontSize: 14,
    color: Palette.textMuted,
    fontWeight: '500',
    marginBottom: 2,
  },
  headerTitle: {
    fontSize: 26,
    fontWeight: '800',
    color: Palette.text,
    letterSpacing: -0.3,
  },
  roleSubtitle: {
    fontSize: 13,
    color: Palette.primary,
    fontWeight: '600',
    marginTop: 2,
  },
  avatarBadge: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: Palette.primary,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: Palette.primaryLight,
  },
  avatarBadgeText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '800',
  },
  highlightCard: {
    backgroundColor: Palette.primary,
    padding: 20,
    borderRadius: 20,
    marginBottom: 22,
    ...CardShadow,
  },
  highlightTopRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  highlightBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.16)',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 999,
    gap: 6,
  },
  highlightBadgeText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '600',
  },
  highlightDate: {
    color: Palette.primaryLight,
    fontSize: 12,
    fontWeight: '600',
  },
  countText: {
    fontSize: 40,
    fontWeight: '800',
    color: '#FFFFFF',
    lineHeight: 46,
  },
  highlightLabel: {
    fontSize: 14,
    color: Palette.primaryLight,
    fontWeight: '500',
    marginBottom: 18,
  },
  miniMetricsRow: {
    flexDirection: 'row',
    backgroundColor: 'rgba(15, 23, 42, 0.18)',
    borderRadius: 14,
    paddingVertical: 12,
    paddingHorizontal: 8,
  },
  miniMetric: {
    flex: 1,
    alignItems: 'center',
  },
  miniMetricValue: {
    color: '#FFFFFF',
    fontSize: 17,
    fontWeight: '700',
  },
  miniMetricLabel: {
    color: Palette.primaryLight,
    fontSize: 11,
    marginTop: 2,
  },
  miniMetricDivider: {
    width: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: Palette.text,
    marginBottom: 12,
  },
  quickActionsContainer: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 24,
  },
  actionCard: {
    backgroundColor: Palette.surface,
    flex: 1,
    padding: 18,
    borderRadius: 18,
    alignItems: 'flex-start',
    borderWidth: 1,
    borderColor: Palette.border,
    ...CardShadow,
  },
  cardPressed: {
    opacity: 0.9,
    transform: [{ scale: 0.99 }],
  },
  actionIconBadge: {
    width: 46,
    height: 46,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  actionText: {
    color: Palette.primary,
    fontWeight: '700',
    fontSize: 16,
    marginBottom: 2,
  },
  actionSubtext: {
    color: Palette.textMuted,
    fontSize: 12,
  },
  sectionHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  seeAllText: {
    color: Palette.primary,
    fontWeight: '700',
    fontSize: 14,
  },
  recentCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Palette.surface,
    padding: 16,
    borderRadius: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: Palette.border,
    ...CardShadow,
  },
  recentIconContainer: {
    width: 46,
    height: 46,
    borderRadius: 14,
    backgroundColor: Palette.primarySurface,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 14,
  },
  recentInfo: {
    flex: 1,
  },
  recentTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: Palette.text,
    marginBottom: 3,
  },
  recentClient: {
    fontSize: 13,
    color: Palette.textSecondary,
  },
  recentRight: {
    alignItems: 'flex-end',
    gap: 6,
  },
  priorityPill: {
    paddingHorizontal: 9,
    paddingVertical: 3,
    borderRadius: 999,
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
  priorityPillText: {
    fontSize: 11,
    fontWeight: '700',
  },
  recentTime: {
    fontSize: 11,
    color: Palette.textMuted,
    fontWeight: '500',
  },
});

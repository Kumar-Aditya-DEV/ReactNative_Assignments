import React from 'react';
import { View, Text, StyleSheet, SafeAreaView, Pressable, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import userData from '../../../constants/userData.json';
import { useSurvey } from '../../context/SurveyContext';
import { Palette, CardShadow } from '@/constants/theme';

export default function ProfileScreen() {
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
        {/* Header Profile Card */}
        <View style={styles.profileCard}>
          <View style={styles.avatarContainer}>
            <Text style={styles.avatarText}>{initials}</Text>
          </View>
          <Text style={styles.userName}>{userData.name}</Text>
          <View style={styles.rolePill}>
            <Text style={styles.userStatus}>{userData.status}</Text>
          </View>
          <Text style={styles.userEmail}>{userData.email}</Text>
          <Pressable style={styles.editButton}>
            <Ionicons name="create-outline" size={16} color="#FFFFFF" />
            <Text style={styles.editButtonText}>Edit Profile</Text>
          </Pressable>
        </View>

        <View style={styles.statsContainer}>
          <View style={styles.statBox}>
            <Text style={styles.statNumber}>{completedCount}</Text>
            <Text style={styles.statLabel}>Completed</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.statBox}>
            <Text style={styles.statNumber}>{pendingCount}</Text>
            <Text style={styles.statLabel}>Pending</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.statBox}>
            <Text style={styles.statNumber}>{totalCount}</Text>
            <Text style={styles.statLabel}>Total</Text>
          </View>
        </View>

        {/* Settings Menu List */}
        <View style={styles.menuContainer}>
          <Text style={styles.menuTitle}>Account Settings</Text>

          <Pressable style={styles.menuItem}>
            <View style={styles.menuIconContainer}>
              <Ionicons name="settings-outline" size={22} color={Palette.primary} />
            </View>
            <Text style={styles.menuItemText}>General Preferences</Text>
            <Ionicons name="chevron-forward" size={20} color={Palette.textMuted} />
          </Pressable>

          <Pressable style={styles.menuItem}>
            <View style={styles.menuIconContainer}>
              <Ionicons name="notifications-outline" size={22} color={Palette.primary} />
            </View>
            <Text style={styles.menuItemText}>Notifications</Text>
            <Ionicons name="chevron-forward" size={20} color={Palette.textMuted} />
          </Pressable>

          <Pressable style={styles.menuItem}>
            <View style={styles.menuIconContainer}>
              <Ionicons name="lock-closed-outline" size={22} color={Palette.primary} />
            </View>
            <Text style={styles.menuItemText}>Privacy & Security</Text>
            <Ionicons name="chevron-forward" size={20} color={Palette.textMuted} />
          </Pressable>

          <Pressable style={[styles.menuItem, styles.logoutItem]}>
            <View style={[styles.menuIconContainer, { backgroundColor: Palette.priorityHighBg }]}>
              <Ionicons name="log-out-outline" size={22} color={Palette.danger} />
            </View>
            <Text style={[styles.menuItemText, { color: Palette.danger }]}>Log Out</Text>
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
  scrollContent: {
    padding: 18,
    paddingBottom: 110,
  },
  profileCard: {
    backgroundColor: Palette.surface,
    borderRadius: 20,
    padding: 24,
    alignItems: 'center',
    marginBottom: 16,
    borderWidth: 1,
    borderColor: Palette.border,
    ...CardShadow,
  },
  avatarContainer: {
    width: 96,
    height: 96,
    borderRadius: 48,
    backgroundColor: Palette.primary,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 14,
    borderWidth: 4,
    borderColor: Palette.primaryLight,
  },
  avatarText: {
    color: '#FFFFFF',
    fontSize: 32,
    fontWeight: '800',
  },
  userName: {
    fontSize: 24,
    fontWeight: '800',
    color: Palette.text,
    marginBottom: 6,
  },
  rolePill: {
    backgroundColor: Palette.primaryLight,
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 999,
    marginBottom: 8,
  },
  userStatus: {
    fontSize: 13,
    color: Palette.primaryDark,
    fontWeight: '700',
  },
  userEmail: {
    fontSize: 14,
    color: Palette.textSecondary,
    marginBottom: 16,
  },
  editButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: Palette.primary,
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 999,
  },
  editButtonText: {
    color: '#FFFFFF',
    fontWeight: '700',
    fontSize: 14,
  },
  statsContainer: {
    flexDirection: 'row',
    backgroundColor: Palette.surface,
    borderRadius: 18,
    paddingVertical: 18,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: Palette.border,
    ...CardShadow,
  },
  statBox: {
    flex: 1,
    alignItems: 'center',
  },
  statNumber: {
    fontSize: 24,
    fontWeight: '800',
    color: Palette.primary,
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 13,
    color: Palette.textMuted,
    fontWeight: '500',
  },
  statDivider: {
    width: 1,
    backgroundColor: Palette.border,
    height: '75%',
    alignSelf: 'center',
  },
  menuContainer: {
    backgroundColor: Palette.surface,
    borderRadius: 18,
    padding: 16,
    borderWidth: 1,
    borderColor: Palette.border,
    ...CardShadow,
  },
  menuTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: Palette.text,
    marginBottom: 12,
    marginLeft: 4,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: Palette.border,
  },
  menuIconContainer: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: Palette.primarySurface,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 14,
  },
  menuItemText: {
    flex: 1,
    fontSize: 15,
    color: Palette.text,
    fontWeight: '600',
  },
  logoutItem: {
    borderBottomWidth: 0,
    marginTop: 4,
  },
});

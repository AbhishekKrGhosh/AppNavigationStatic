import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import type { ProfileStackParamList } from '../../types/navigation';
import { ScreenWrapper } from '../../components';
import { useAppTheme } from '../../hooks';
import { BorderRadius, Spacing, Typography } from '../../theme';

const MENU_ITEMS = [
  { id: '1', emoji: '👤', label: 'Edit Profile' },
  { id: '2', emoji: '🔐', label: 'Privacy & Security' },
  { id: '3', emoji: '🔔', label: 'Notification Preferences' },
  { id: '4', emoji: '🎨', label: 'Appearance' },
  { id: '5', emoji: '📱', label: 'Connected Devices' },
  { id: '6', emoji: '❓', label: 'Help & Support' },
];

export function ProfileScreen() {
  const { colors } = useAppTheme();
  const navigation =
    useNavigation<NativeStackNavigationProp<ProfileStackParamList>>();

  return (
    <ScreenWrapper scrollable>
      <View
        style={[
          styles.profileHeader,
          { backgroundColor: colors.surfaceVariant },
        ]}
      >
        <View style={[styles.avatar, { backgroundColor: colors.primary }]}>
          <Text style={styles.avatarText}>AK</Text>
        </View>
        <Text style={[Typography.h2, { color: colors.text }]}>
          Abhishek Kumar
        </Text>
        <Text style={[Typography.body2, { color: colors.textSecondary }]}>
          abhishek@example.com
        </Text>

        <View style={styles.statsRow}>
          {[
            { label: 'Projects', value: '12' },
            { label: 'Following', value: '248' },
            { label: 'Followers', value: '1.2K' },
          ].map(stat => (
            <View key={stat.label} style={styles.stat}>
              <Text style={[Typography.subtitle1, { color: colors.text }]}>
                {stat.value}
              </Text>
              <Text
                style={[Typography.caption, { color: colors.textSecondary }]}
              >
                {stat.label}
              </Text>
            </View>
          ))}
        </View>
      </View>

      <View
        style={[
          styles.menuSection,
          { backgroundColor: colors.card, borderColor: colors.border },
        ]}
      >
        {MENU_ITEMS.map((item, index) => (
          <Pressable
            key={item.id}
            onPress={() =>
              navigation.navigate('Details', { title: item.label, id: item.id })
            }
            style={({ pressed }) => [
              styles.menuItem,
              { opacity: pressed ? 0.6 : 1 },
              index < MENU_ITEMS.length - 1 && {
                borderBottomWidth: StyleSheet.hairlineWidth,
                borderBottomColor: colors.border,
              },
            ]}
          >
            <Text style={styles.menuEmoji}>{item.emoji}</Text>
            <Text style={[Typography.body1, { color: colors.text, flex: 1 }]}>
              {item.label}
            </Text>
            <Text style={[Typography.body1, { color: colors.textTertiary }]}>
              ›
            </Text>
          </Pressable>
        ))}
      </View>

      <Pressable
        style={({ pressed }) => [
          styles.logoutButton,
          { backgroundColor: colors.error, opacity: pressed ? 0.8 : 1 },
        ]}
      >
        <Text style={[Typography.button, { color: '#FFFFFF' }]}>Sign Out</Text>
      </Pressable>
    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({
  profileHeader: {
    alignItems: 'center',
    padding: Spacing.xl,
    borderRadius: BorderRadius.xl,
    marginTop: Spacing.base,
    gap: Spacing.sm,
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: Spacing.sm,
  },
  avatarText: {
    fontSize: 28,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  statsRow: {
    flexDirection: 'row',
    marginTop: Spacing.base,
    gap: Spacing['2xl'],
  },
  stat: {
    alignItems: 'center',
    gap: 2,
  },
  menuSection: {
    borderRadius: BorderRadius.lg,
    borderWidth: 1,
    marginTop: Spacing.lg,
    overflow: 'hidden',
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: Spacing.base,
    gap: Spacing.md,
  },
  menuEmoji: {
    fontSize: 20,
  },
  logoutButton: {
    alignItems: 'center',
    padding: Spacing.base,
    borderRadius: BorderRadius.lg,
    marginTop: Spacing.lg,
    marginBottom: Spacing.xl,
  },
});

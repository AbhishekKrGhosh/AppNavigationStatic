import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import type { FavoritesStackParamList } from '../../types/navigation';
import { Card, ScreenWrapper, SectionHeader } from '../../components';
import { useAppTheme } from '../../hooks';
import { BorderRadius, Spacing, Typography } from '../../theme';

const FAVORITES = [
  {
    id: '1',
    emoji: '⭐',
    title: 'React Native Guide',
    subtitle: 'Saved 2 days ago',
  },
  {
    id: '2',
    emoji: '⭐',
    title: 'TypeScript Handbook',
    subtitle: 'Saved last week',
  },
  {
    id: '3',
    emoji: '⭐',
    title: 'Navigation Patterns',
    subtitle: 'Saved 2 weeks ago',
  },
];

const COLLECTIONS = [
  { id: '1', emoji: '📚', title: 'Reading List', subtitle: '12 items' },
  { id: '2', emoji: '💡', title: 'Ideas', subtitle: '8 items' },
  { id: '3', emoji: '🎯', title: 'Goals', subtitle: '5 items' },
];

export function FavoritesScreen() {
  const { colors } = useAppTheme();
  const navigation =
    useNavigation<NativeStackNavigationProp<FavoritesStackParamList>>();

  return (
    <ScreenWrapper scrollable>
      <View style={[styles.statsRow, { marginTop: Spacing.base }]}>
        {[
          { label: 'Saved', value: '24', emoji: '💾' },
          { label: 'Collections', value: '6', emoji: '📁' },
          { label: 'Shared', value: '3', emoji: '🔗' },
        ].map(stat => (
          <View
            key={stat.label}
            style={[
              styles.statCard,
              { backgroundColor: colors.surfaceVariant },
            ]}
          >
            <Text style={styles.statEmoji}>{stat.emoji}</Text>
            <Text style={[Typography.h3, { color: colors.text }]}>
              {stat.value}
            </Text>
            <Text style={[Typography.caption, { color: colors.textSecondary }]}>
              {stat.label}
            </Text>
          </View>
        ))}
      </View>

      <SectionHeader title="Recent Favorites" action="See all" />
      {FAVORITES.map(item => (
        <Card
          key={item.id}
          emoji={item.emoji}
          title={item.title}
          subtitle={item.subtitle}
          onPress={() =>
            navigation.navigate('Details', { title: item.title, id: item.id })
          }
        />
      ))}

      <SectionHeader title="Collections" action="New" />
      {COLLECTIONS.map(item => (
        <Card
          key={item.id}
          emoji={item.emoji}
          title={item.title}
          subtitle={item.subtitle}
          onPress={() =>
            navigation.navigate('Details', { title: item.title, id: item.id })
          }
        />
      ))}
    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({
  statsRow: {
    flexDirection: 'row',
    gap: Spacing.sm,
  },
  statCard: {
    flex: 1,
    alignItems: 'center',
    padding: Spacing.base,
    borderRadius: BorderRadius.lg,
    gap: Spacing.xs,
  },
  statEmoji: {
    fontSize: 24,
  },
});

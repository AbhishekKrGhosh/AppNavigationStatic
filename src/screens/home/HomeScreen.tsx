import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import type { HomeStackParamList } from '../../types/navigation';
import { Card, ScreenWrapper, SectionHeader } from '../../components';
import { useAppTheme } from '../../hooks';
import { BorderRadius, Spacing, Typography } from '../../theme';

const QUICK_ACTIONS = [
  { id: '1', emoji: '📊', title: 'Analytics', subtitle: 'View your stats' },
  { id: '2', emoji: '📝', title: 'Notes', subtitle: 'Quick notes' },
  { id: '3', emoji: '📅', title: 'Calendar', subtitle: 'Upcoming events' },
  { id: '4', emoji: '💬', title: 'Messages', subtitle: '3 unread' },
];

const RECENT_ITEMS = [
  {
    id: '1',
    emoji: '📄',
    title: 'Project Update',
    subtitle: 'Updated 2 hours ago',
  },
  {
    id: '2',
    emoji: '🎨',
    title: 'Design Review',
    subtitle: 'Updated yesterday',
  },
  {
    id: '3',
    emoji: '🔧',
    title: 'Bug Fix #1234',
    subtitle: 'Updated 3 days ago',
  },
];

export function HomeScreen() {
  const { colors } = useAppTheme();
  const navigation =
    useNavigation<NativeStackNavigationProp<HomeStackParamList>>();

  return (
    <ScreenWrapper scrollable>
      <View style={[styles.banner, { backgroundColor: colors.primary }]}>
        <Text style={[Typography.overline, { color: 'rgba(255,255,255,0.7)' }]}>
          WELCOME BACK
        </Text>
        <Text style={[Typography.h2, { color: '#FFFFFF' }]}>
          Good afternoon! 👋
        </Text>
        <Text
          style={[
            Typography.body2,
            { color: 'rgba(255,255,255,0.8)', marginTop: Spacing.xs },
          ]}
        >
          You have 5 tasks pending today
        </Text>
      </View>

      <SectionHeader title="Quick Actions" action="See all" />
      <View style={styles.grid}>
        {QUICK_ACTIONS.map(item => (
          <View key={item.id} style={styles.gridItem}>
            <Card
              emoji={item.emoji}
              title={item.title}
              subtitle={item.subtitle}
              onPress={() =>
                navigation.navigate('Details', {
                  title: item.title,
                  id: item.id,
                })
              }
            />
          </View>
        ))}
      </View>

      <SectionHeader title="Recent Activity" action="View all" />
      {RECENT_ITEMS.map(item => (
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
  banner: {
    padding: Spacing.xl,
    borderRadius: BorderRadius.xl,
    marginTop: Spacing.base,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginHorizontal: -Spacing.xs,
  },
  gridItem: {
    width: '50%',
    paddingHorizontal: Spacing.xs,
  },
});

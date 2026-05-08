import React from 'react';
import {FlatList, StyleSheet, Text, View} from 'react-native';
import {ScreenWrapper} from '../../components';
import {useAppTheme} from '../../hooks';
import {BorderRadius, Spacing, Typography} from '../../theme';

type Notification = {
  id: string;
  emoji: string;
  title: string;
  message: string;
  time: string;
  read: boolean;
};

const NOTIFICATIONS: Notification[] = [
  {id: '1', emoji: '🔔', title: 'New Update', message: 'App version 2.0 is now available', time: '2m ago', read: false},
  {id: '2', emoji: '👥', title: 'Team Invite', message: 'John invited you to Project Alpha', time: '15m ago', read: false},
  {id: '3', emoji: '✅', title: 'Task Complete', message: 'Your build succeeded', time: '1h ago', read: false},
  {id: '4', emoji: '💬', title: 'New Comment', message: 'Sarah commented on your post', time: '2h ago', read: true},
  {id: '5', emoji: '🎉', title: 'Achievement', message: 'You completed 100 tasks!', time: '1d ago', read: true},
  {id: '6', emoji: '📢', title: 'Announcement', message: 'Maintenance scheduled for tomorrow', time: '2d ago', read: true},
  {id: '7', emoji: '🔒', title: 'Security', message: 'New login from MacBook Pro', time: '3d ago', read: true},
  {id: '8', emoji: '📦', title: 'Delivery', message: 'Your export is ready to download', time: '5d ago', read: true},
];

export function NotificationsScreen() {
  const {colors} = useAppTheme();

  const renderNotification = ({item}: {item: Notification}) => (
    <View
      style={[
        styles.notification,
        {
          backgroundColor: item.read ? colors.card : colors.surfaceVariant,
          borderColor: colors.border,
        },
      ]}>
      <View style={[styles.emojiBox, {backgroundColor: item.read ? colors.surfaceVariant : colors.primaryLight}]}>
        <Text style={styles.emoji}>{item.emoji}</Text>
      </View>
      <View style={styles.content}>
        <View style={styles.header}>
          <Text style={[Typography.subtitle2, {color: colors.text, flex: 1}]} numberOfLines={1}>
            {item.title}
          </Text>
          <Text style={[Typography.caption, {color: colors.textTertiary}]}>{item.time}</Text>
        </View>
        <Text style={[Typography.body2, {color: colors.textSecondary}]} numberOfLines={2}>
          {item.message}
        </Text>
      </View>
      {!item.read && <View style={[styles.unreadDot, {backgroundColor: colors.primary}]} />}
    </View>
  );

  return (
    <ScreenWrapper>
      <FlatList
        data={NOTIFICATIONS}
        keyExtractor={item => item.id}
        renderItem={renderNotification}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.list}
        ItemSeparatorComponent={() => <View style={{height: Spacing.sm}} />}
      />
    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({
  list: {
    paddingTop: Spacing.base,
    paddingBottom: Spacing.xl,
  },
  notification: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: Spacing.md,
    borderRadius: BorderRadius.lg,
    borderWidth: 1,
  },
  emojiBox: {
    width: 44,
    height: 44,
    borderRadius: BorderRadius.md,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: Spacing.md,
  },
  emoji: {
    fontSize: 20,
  },
  content: {
    flex: 1,
    gap: 2,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
  },
  unreadDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginLeft: Spacing.sm,
  },
});

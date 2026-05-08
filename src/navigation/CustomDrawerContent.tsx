import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import {
  DrawerContentScrollView,
  type DrawerContentComponentProps,
} from '@react-navigation/drawer';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useAppTheme } from '../hooks';
import { BorderRadius, Spacing, Typography } from '../theme';

type DrawerItem = {
  label: string;
  emoji: string;
  route: string;
};

const DRAWER_ITEMS: DrawerItem[] = [
  { label: 'Home', emoji: '🏠', route: 'HomeTabs' },
  { label: 'Settings', emoji: '⚙️', route: 'Settings' },
  { label: 'About', emoji: 'ℹ️', route: 'About' },
];

export function CustomDrawerContent(props: DrawerContentComponentProps) {
  const { colors } = useAppTheme();
  const insets = useSafeAreaInsets();
  const { state, navigation } = props;

  const activeRoute = state.routes[state.index]?.name;

  return (
    <View
      style={[styles.container, { backgroundColor: colors.drawerBackground }]}
    >
      <DrawerContentScrollView
        {...props}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Header */}
        <View
          style={[
            styles.header,
            {
              borderBottomColor: colors.border,
              paddingTop: insets.top + Spacing.base,
            },
          ]}
        >
          <View style={[styles.avatar, { backgroundColor: colors.primary }]}>
            <Text style={styles.avatarText}>AK</Text>
          </View>
          <Text style={[Typography.subtitle1, { color: colors.text }]}>
            Abhishek Kumar
          </Text>
          <Text style={[Typography.caption, { color: colors.textSecondary }]}>
            abhishek@example.com
          </Text>
        </View>

        {/* Navigation Items */}
        <View style={styles.navSection}>
          {DRAWER_ITEMS.map(item => {
            const isActive = activeRoute === item.route;
            return (
              <Pressable
                key={item.route}
                onPress={() => navigation.navigate(item.route)}
                style={({ pressed }) => [
                  styles.navItem,
                  {
                    backgroundColor: isActive
                      ? colors.drawerActiveBackground
                      : 'transparent',
                    opacity: pressed ? 0.7 : 1,
                  },
                ]}
              >
                <Text style={styles.navEmoji}>{item.emoji}</Text>
                <Text
                  style={[
                    Typography.body1,
                    {
                      color: isActive
                        ? colors.drawerActiveText
                        : colors.drawerInactiveText,
                      fontWeight: isActive ? '600' : '400',
                    },
                  ]}
                >
                  {item.label}
                </Text>
              </Pressable>
            );
          })}
        </View>
      </DrawerContentScrollView>

      {/* Footer */}
      <View
        style={[
          styles.footer,
          {
            borderTopColor: colors.border,
            paddingBottom: insets.bottom + Spacing.base,
          },
        ]}
      >
        <Text style={[Typography.caption, { color: colors.textTertiary }]}>
          AppNavigation v1.0.0
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContent: {
    paddingTop: 0,
  },
  header: {
    padding: Spacing.xl,
    borderBottomWidth: StyleSheet.hairlineWidth,
    gap: Spacing.xs,
  },
  avatar: {
    width: 56,
    height: 56,
    borderRadius: 28,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: Spacing.sm,
  },
  avatarText: {
    fontSize: 20,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  navSection: {
    paddingTop: Spacing.md,
    paddingHorizontal: Spacing.sm,
  },
  navItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: Spacing.md,
    paddingHorizontal: Spacing.base,
    borderRadius: BorderRadius.lg,
    marginBottom: Spacing.xs,
    gap: Spacing.md,
  },
  navEmoji: {
    fontSize: 20,
  },
  footer: {
    padding: Spacing.base,
    borderTopWidth: StyleSheet.hairlineWidth,
    alignItems: 'center',
  },
});

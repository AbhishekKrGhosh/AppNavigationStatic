import React from 'react';
import {Pressable, StyleSheet, Text, View} from 'react-native';
import {DrawerActions, useNavigation} from '@react-navigation/native';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import {useAppTheme} from '../hooks';
import {Spacing, Typography} from '../theme';

type Props = {
  title: string;
  canGoBack?: boolean;
  showDrawerToggle?: boolean;
};

export function CustomHeader({
  title,
  canGoBack = false,
  showDrawerToggle = false,
}: Props) {
  const {colors} = useAppTheme();
  const insets = useSafeAreaInsets();
  const navigation = useNavigation();

  const handleLogoPress = () => {
    // Navigate to the root Home screen
    navigation.reset({
      index: 0,
      routes: [{name: 'HomeTabs' as never}],
    });
  };

  const handleBackPress = () => {
    navigation.goBack();
  };

  const handleDrawerToggle = () => {
    navigation.dispatch(DrawerActions.toggleDrawer());
  };

  return (
    <View
      style={[
        styles.container,
        {
          paddingTop: insets.top,
          backgroundColor: colors.background,
          borderBottomColor: colors.border,
        },
      ]}>
      <View style={styles.content}>
        {/* Left side */}
        <View style={styles.leftSection}>
          {showDrawerToggle && (
            <Pressable
              onPress={handleDrawerToggle}
              style={({pressed}) => [styles.iconButton, {opacity: pressed ? 0.5 : 1}]}
              hitSlop={8}>
              <Text style={[styles.icon, {color: colors.primary}]}>☰</Text>
            </Pressable>
          )}
          {canGoBack && (
            <Pressable
              onPress={handleBackPress}
              style={({pressed}) => [styles.iconButton, {opacity: pressed ? 0.5 : 1}]}
              hitSlop={8}>
              <Text style={[styles.backIcon, {color: colors.primary}]}>‹</Text>
            </Pressable>
          )}
        </View>

        {/* Center - Logo + Title */}
        <Pressable
          onPress={handleLogoPress}
          style={({pressed}) => [styles.centerSection, {opacity: pressed ? 0.7 : 1}]}>
          <Text style={styles.logo}>🚀</Text>
          <Text
            style={[Typography.subtitle1, {color: colors.text}]}
            numberOfLines={1}>
            {title}
          </Text>
        </Pressable>

        {/* Right side - spacer to balance layout */}
        <View style={styles.rightSection} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    borderBottomWidth: StyleSheet.hairlineWidth,
  },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
    height: 52,
    paddingHorizontal: Spacing.sm,
  },
  leftSection: {
    width: 44,
    alignItems: 'flex-start',
    justifyContent: 'center',
  },
  centerSection: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.sm,
  },
  rightSection: {
    width: 44,
  },
  iconButton: {
    padding: Spacing.xs,
  },
  icon: {
    fontSize: 22,
  },
  backIcon: {
    fontSize: 34,
    lineHeight: 36,
    marginTop: -2,
  },
  logo: {
    fontSize: 20,
  },
});

import React, {useState} from 'react';
import {Pressable, StyleSheet, Switch, Text, View} from 'react-native';
import {ScreenWrapper} from '../../components';
import {useAppTheme} from '../../hooks';
import {BorderRadius, Spacing, Typography} from '../../theme';

type ToggleSetting = {
  id: string;
  emoji: string;
  label: string;
  description: string;
};

const TOGGLE_SETTINGS: ToggleSetting[] = [
  {id: 'push', emoji: '🔔', label: 'Push Notifications', description: 'Receive push notifications'},
  {id: 'biometric', emoji: '🔐', label: 'Biometric Login', description: 'Use Face ID or fingerprint'},
  {id: 'analytics', emoji: '📊', label: 'Analytics', description: 'Share usage data to improve app'},
  {id: 'autoUpdate', emoji: '🔄', label: 'Auto Update', description: 'Automatically update the app'},
];

const INFO_ITEMS = [
  {id: 'version', label: 'App Version', value: '1.0.0'},
  {id: 'build', label: 'Build Number', value: '2026.05.08'},
  {id: 'env', label: 'Environment', value: 'Production'},
];

export function SettingsScreen() {
  const {colors} = useAppTheme();
  const [toggles, setToggles] = useState<Record<string, boolean>>({
    push: true,
    biometric: false,
    analytics: true,
    autoUpdate: true,
  });

  const handleToggle = (id: string) => {
    setToggles(prev => ({...prev, [id]: !prev[id]}));
  };

  return (
    <ScreenWrapper scrollable>
      <Text style={[Typography.overline, {color: colors.textTertiary, marginTop: Spacing.lg}]}>
        PREFERENCES
      </Text>
      <View style={[styles.section, {backgroundColor: colors.card, borderColor: colors.border}]}>
        {TOGGLE_SETTINGS.map((item, index) => (
          <View
            key={item.id}
            style={[
              styles.settingRow,
              index < TOGGLE_SETTINGS.length - 1 && {
                borderBottomWidth: StyleSheet.hairlineWidth,
                borderBottomColor: colors.border,
              },
            ]}>
            <Text style={styles.emoji}>{item.emoji}</Text>
            <View style={styles.settingContent}>
              <Text style={[Typography.body1, {color: colors.text}]}>{item.label}</Text>
              <Text style={[Typography.caption, {color: colors.textTertiary}]}>
                {item.description}
              </Text>
            </View>
            <Switch
              value={toggles[item.id]}
              onValueChange={() => handleToggle(item.id)}
              trackColor={{false: colors.border, true: colors.primaryLight}}
              thumbColor={toggles[item.id] ? colors.primary : colors.textTertiary}
            />
          </View>
        ))}
      </View>

      <Text style={[Typography.overline, {color: colors.textTertiary, marginTop: Spacing.lg}]}>
        ABOUT
      </Text>
      <View style={[styles.section, {backgroundColor: colors.card, borderColor: colors.border}]}>
        {INFO_ITEMS.map((item, index) => (
          <View
            key={item.id}
            style={[
              styles.infoRow,
              index < INFO_ITEMS.length - 1 && {
                borderBottomWidth: StyleSheet.hairlineWidth,
                borderBottomColor: colors.border,
              },
            ]}>
            <Text style={[Typography.body1, {color: colors.text}]}>{item.label}</Text>
            <Text style={[Typography.body2, {color: colors.textSecondary}]}>{item.value}</Text>
          </View>
        ))}
      </View>

      <Text style={[Typography.overline, {color: colors.textTertiary, marginTop: Spacing.lg}]}>
        DANGER ZONE
      </Text>
      <View style={[styles.section, {backgroundColor: colors.card, borderColor: colors.border}]}>
        {[
          {label: 'Clear Cache', emoji: '🗑️'},
          {label: 'Reset Preferences', emoji: '♻️'},
          {label: 'Delete Account', emoji: '⚠️'},
        ].map((item, index, arr) => (
          <Pressable
            key={item.label}
            style={({pressed}) => [
              styles.dangerRow,
              {opacity: pressed ? 0.6 : 1},
              index < arr.length - 1 && {
                borderBottomWidth: StyleSheet.hairlineWidth,
                borderBottomColor: colors.border,
              },
            ]}>
            <Text style={styles.emoji}>{item.emoji}</Text>
            <Text style={[Typography.body1, {color: colors.error}]}>{item.label}</Text>
          </Pressable>
        ))}
      </View>
    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({
  section: {
    borderRadius: BorderRadius.lg,
    borderWidth: 1,
    marginTop: Spacing.sm,
    overflow: 'hidden',
  },
  settingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: Spacing.base,
    gap: Spacing.md,
  },
  settingContent: {
    flex: 1,
    gap: 2,
  },
  emoji: {
    fontSize: 20,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: Spacing.base,
  },
  dangerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: Spacing.base,
    gap: Spacing.md,
  },
});

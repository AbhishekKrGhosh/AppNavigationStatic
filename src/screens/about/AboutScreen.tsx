import React from 'react';
import {Linking, Pressable, StyleSheet, Text, View} from 'react-native';
import {ScreenWrapper} from '../../components';
import {useAppTheme} from '../../hooks';
import {BorderRadius, Spacing, Typography} from '../../theme';

const LINKS = [
  {id: '1', emoji: '📜', label: 'Terms of Service', url: 'https://example.com/terms'},
  {id: '2', emoji: '🔒', label: 'Privacy Policy', url: 'https://example.com/privacy'},
  {id: '3', emoji: '📄', label: 'Licenses', url: 'https://example.com/licenses'},
  {id: '4', emoji: '💻', label: 'Source Code', url: 'https://github.com'},
];

export function AboutScreen() {
  const {colors} = useAppTheme();

  return (
    <ScreenWrapper scrollable>
      <View style={[styles.logoSection, {backgroundColor: colors.surfaceVariant}]}>
        <Text style={styles.logo}>🚀</Text>
        <Text style={[Typography.h1, {color: colors.text}]}>AppNavigation</Text>
        <Text style={[Typography.body2, {color: colors.textSecondary}]}>
          Version 1.0.0 (Build 2026.05.08)
        </Text>
        <Text
          style={[
            Typography.body2,
            {color: colors.textSecondary, textAlign: 'center', marginTop: Spacing.sm},
          ]}>
          A beautifully crafted React Native app showcasing modern navigation patterns
          with production-ready architecture.
        </Text>
      </View>

      <Text style={[Typography.overline, {color: colors.textTertiary, marginTop: Spacing.lg}]}>
        BUILT WITH
      </Text>
      <View style={[styles.techGrid, {marginTop: Spacing.sm}]}>
        {[
          {name: 'React Native', version: '0.85'},
          {name: 'React Navigation', version: '7.x'},
          {name: 'TypeScript', version: '5.x'},
          {name: 'Reanimated', version: '4.x'},
        ].map(tech => (
          <View
            key={tech.name}
            style={[styles.techCard, {backgroundColor: colors.card, borderColor: colors.border}]}>
            <Text style={[Typography.subtitle2, {color: colors.text}]}>{tech.name}</Text>
            <Text style={[Typography.caption, {color: colors.primary}]}>v{tech.version}</Text>
          </View>
        ))}
      </View>

      <Text style={[Typography.overline, {color: colors.textTertiary, marginTop: Spacing.lg}]}>
        LEGAL
      </Text>
      <View style={[styles.linksSection, {backgroundColor: colors.card, borderColor: colors.border}]}>
        {LINKS.map((link, index) => (
          <Pressable
            key={link.id}
            onPress={() => Linking.openURL(link.url)}
            style={({pressed}) => [
              styles.linkRow,
              {opacity: pressed ? 0.6 : 1},
              index < LINKS.length - 1 && {
                borderBottomWidth: StyleSheet.hairlineWidth,
                borderBottomColor: colors.border,
              },
            ]}>
            <Text style={styles.linkEmoji}>{link.emoji}</Text>
            <Text style={[Typography.body1, {color: colors.text, flex: 1}]}>{link.label}</Text>
            <Text style={[Typography.body1, {color: colors.textTertiary}]}>›</Text>
          </Pressable>
        ))}
      </View>

      <Text
        style={[
          Typography.caption,
          {color: colors.textTertiary, textAlign: 'center', marginTop: Spacing['2xl'], marginBottom: Spacing.xl},
        ]}>
        Made with ❤️ using React Native
      </Text>
    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({
  logoSection: {
    alignItems: 'center',
    padding: Spacing['2xl'],
    borderRadius: BorderRadius.xl,
    marginTop: Spacing.base,
    gap: Spacing.sm,
  },
  logo: {
    fontSize: 64,
    marginBottom: Spacing.sm,
  },
  techGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.sm,
  },
  techCard: {
    width: '48%',
    padding: Spacing.base,
    borderRadius: BorderRadius.lg,
    borderWidth: 1,
    alignItems: 'center',
    gap: Spacing.xs,
  },
  linksSection: {
    borderRadius: BorderRadius.lg,
    borderWidth: 1,
    marginTop: Spacing.sm,
    overflow: 'hidden',
  },
  linkRow: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: Spacing.base,
    gap: Spacing.md,
  },
  linkEmoji: {
    fontSize: 20,
  },
});

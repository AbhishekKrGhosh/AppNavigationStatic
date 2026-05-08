import React from 'react';
import {StyleSheet, Text, View} from 'react-native';
import type {StaticScreenProps} from '@react-navigation/native';
import {ScreenWrapper} from '../../components';
import {useAppTheme} from '../../hooks';
import {BorderRadius, Spacing, Typography} from '../../theme';

type Props = StaticScreenProps<{
  title: string;
  id: string;
}>;

export function DetailsScreen({route}: Props) {
  const {colors} = useAppTheme();
  const {title, id} = route.params;

  return (
    <ScreenWrapper scrollable>
      <View style={[styles.hero, {backgroundColor: colors.surfaceVariant}]}>
        <Text style={styles.heroEmoji}>📋</Text>
        <Text style={[Typography.h2, {color: colors.text}]}>{title}</Text>
        <Text style={[Typography.body2, {color: colors.textSecondary}]}>
          Item ID: {id}
        </Text>
      </View>

      <View style={[styles.infoCard, {backgroundColor: colors.card, borderColor: colors.border}]}>
        <Text style={[Typography.subtitle1, {color: colors.text}]}>Description</Text>
        <Text style={[Typography.body1, {color: colors.textSecondary, marginTop: Spacing.sm}]}>
          This is a detailed view for "{title}". In a production app, this screen
          would fetch data from an API and display rich content specific to this item.
        </Text>
      </View>

      <View style={[styles.infoCard, {backgroundColor: colors.card, borderColor: colors.border}]}>
        <Text style={[Typography.subtitle1, {color: colors.text}]}>Metadata</Text>
        {[
          {label: 'Created', value: 'May 8, 2026'},
          {label: 'Status', value: 'Active'},
          {label: 'Priority', value: 'High'},
          {label: 'Category', value: 'General'},
        ].map(item => (
          <View key={item.label} style={styles.metaRow}>
            <Text style={[Typography.body2, {color: colors.textTertiary}]}>{item.label}</Text>
            <Text style={[Typography.body2, {color: colors.text}]}>{item.value}</Text>
          </View>
        ))}
      </View>
    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({
  hero: {
    alignItems: 'center',
    padding: Spacing['2xl'],
    borderRadius: BorderRadius.xl,
    marginTop: Spacing.base,
    gap: Spacing.sm,
  },
  heroEmoji: {
    fontSize: 48,
    marginBottom: Spacing.sm,
  },
  infoCard: {
    padding: Spacing.base,
    borderRadius: BorderRadius.lg,
    borderWidth: 1,
    marginTop: Spacing.base,
  },
  metaRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: Spacing.sm,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: 'rgba(0,0,0,0.05)',
  },
});

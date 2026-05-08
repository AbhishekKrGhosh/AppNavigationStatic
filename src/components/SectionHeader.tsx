import React from 'react';
import {StyleSheet, Text, View} from 'react-native';
import {useAppTheme} from '../hooks';
import {Spacing, Typography} from '../theme';

type Props = {
  title: string;
  action?: string;
  onActionPress?: () => void;
};

export function SectionHeader({title, action, onActionPress}: Props) {
  const {colors} = useAppTheme();

  return (
    <View style={styles.container}>
      <Text style={[Typography.h3, {color: colors.text}]}>{title}</Text>
      {action && (
        <Text
          style={[Typography.body2, {color: colors.primary}]}
          onPress={onActionPress}>
          {action}
        </Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: Spacing.lg,
    marginBottom: Spacing.md,
  },
});

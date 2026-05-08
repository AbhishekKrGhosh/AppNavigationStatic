import React from 'react';
import {
  Pressable,
  StyleSheet,
  Text,
  View,
  type ViewStyle,
} from 'react-native';
import {useAppTheme} from '../hooks';
import {BorderRadius, Spacing, Typography} from '../theme';

type Props = {
  title: string;
  subtitle?: string;
  emoji?: string;
  onPress?: () => void;
  style?: ViewStyle;
};

export function Card({title, subtitle, emoji, onPress, style}: Props) {
  const {colors} = useAppTheme();

  return (
    <Pressable
      onPress={onPress}
      style={({pressed}) => [
        styles.container,
        {
          backgroundColor: colors.card,
          borderColor: colors.border,
          opacity: pressed ? 0.7 : 1,
        },
        style,
      ]}>
      {emoji && (
        <View
          style={[
            styles.emojiContainer,
            {backgroundColor: colors.surfaceVariant},
          ]}>
          <Text style={styles.emoji}>{emoji}</Text>
        </View>
      )}
      <View style={styles.content}>
        <Text style={[Typography.subtitle2, {color: colors.text}]}>
          {title}
        </Text>
        {subtitle && (
          <Text
            style={[Typography.body2, {color: colors.textSecondary}]}
            numberOfLines={2}>
            {subtitle}
          </Text>
        )}
      </View>
      <Text style={[Typography.body1, {color: colors.textTertiary}]}>›</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: Spacing.base,
    borderRadius: BorderRadius.lg,
    borderWidth: 1,
    marginBottom: Spacing.sm,
  },
  emojiContainer: {
    width: 44,
    height: 44,
    borderRadius: BorderRadius.md,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: Spacing.md,
  },
  emoji: {
    fontSize: 22,
  },
  content: {
    flex: 1,
    gap: 2,
  },
});

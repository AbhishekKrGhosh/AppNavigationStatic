import React from 'react';
import {StyleSheet, Text, View} from 'react-native';
import {useAppTheme} from '../hooks';
import {BorderRadius} from '../theme';

type Props = {
  count: number;
};

export function Badge({count}: Props) {
  const {colors} = useAppTheme();

  if (count <= 0) {
    return null;
  }

  return (
    <View style={[styles.badge, {backgroundColor: colors.notification}]}>
      <Text style={styles.text}>{count > 99 ? '99+' : count}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    position: 'absolute',
    top: -4,
    right: -10,
    minWidth: 18,
    height: 18,
    borderRadius: BorderRadius.full,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 4,
  },
  text: {
    color: '#FFFFFF',
    fontSize: 10,
    fontWeight: '700',
  },
});

import React from 'react';
import {Pressable, StyleSheet, Text} from 'react-native';
import {DrawerActions, useNavigation} from '@react-navigation/native';

export function DrawerToggle() {
  const navigation = useNavigation();

  return (
    <Pressable
      onPress={() => navigation.dispatch(DrawerActions.toggleDrawer())}
      style={({pressed}) => [styles.button, {opacity: pressed ? 0.5 : 1}]}
      hitSlop={8}>
      <Text style={styles.icon}>☰</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    marginLeft: 8,
    padding: 4,
  },
  icon: {
    fontSize: 22,
  },
});

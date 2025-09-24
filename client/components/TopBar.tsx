import React from 'react';
import { View, Text, StyleSheet, ViewStyle } from 'react-native';
import { Colors } from '@/constants/Colors';

type Props = { style?: ViewStyle; title?: string };

export default function TopBar({ style, title }: Props) {
  return (
    <View style={[styles.wrapper, style]}> 
      <Text style={styles.brand}>SMUR Pontoise</Text>
      {title ? <Text style={styles.title}>{title}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    backgroundColor: Colors.primary,
    paddingTop: 40,
    paddingBottom: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  brand: {
    color: Colors.white,
    fontSize: 18,
    fontWeight: 'bold',
  },
  title: {
    marginTop: 8,
    backgroundColor: Colors.skyBlue,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 4,
    color: '#0b3f66',
    fontWeight: '600',
  },
});


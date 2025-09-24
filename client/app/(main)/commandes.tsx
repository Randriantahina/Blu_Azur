import React from 'react';
import { View, Text, StyleSheet, SafeAreaView } from 'react-native';
import TopBar from '@/components/TopBar';
import { Colors } from '@/constants/Colors';

export default function OrdersScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <TopBar title="Commandes" />
      <View style={styles.content}>
        <Text style={styles.text}>Commandes</Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.light.background },
  content: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  text: { fontSize: 18, color: Colors.light.text },
});

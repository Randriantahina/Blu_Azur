import React from 'react';
import { View, Text, StyleSheet, SafeAreaView } from 'react-native';
import TopBar from '@/components/TopBar';
import { Colors } from '@/constants/Colors';

export default function TeamsScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <TopBar title="Gestion des équipes" />
      <View style={styles.content}>
        <Text style={styles.text}>Gestion des équipes</Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.light.background },
  content: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  text: { fontSize: 18, color: Colors.light.text },
});

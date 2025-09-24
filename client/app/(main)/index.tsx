import { View, Text, StyleSheet, SafeAreaView } from 'react-native';
import { Link } from 'expo-router';
import TopBar from '@/components/TopBar';
import { Colors } from '@/constants/Colors';

export default function HomeScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <TopBar title="Bureau" />
      <View style={styles.menu}>
        <Link href="/(main)/equipes" asChild>
          <View style={styles.menuItem}><Text style={styles.menuText}>Gestion des équipes</Text></View>
        </Link>
        <Link href="/(main)/commandes" asChild>
          <View style={styles.menuItem}><Text style={styles.menuText}>Commandes</Text></View>
        </Link>
        <Link href="/(main)/users" asChild>
          <View style={styles.menuItem}><Text style={styles.menuText}>Gestion des utilisateurs</Text></View>
        </Link>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.light.background },
  menu: { padding: 16, gap: 12 },
  menuItem: { backgroundColor: Colors.skyBlue, borderWidth: 1, borderColor: Colors.grey, paddingVertical: 14, borderRadius: 6, alignItems: 'center' },
  menuText: { color: Colors.light.text, fontWeight: '600' },
});

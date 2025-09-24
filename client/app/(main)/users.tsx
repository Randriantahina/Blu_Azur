import {
  View,
  Text,
  FlatList,
  StyleSheet,
  TouchableOpacity,
  SafeAreaView,
  TextInput,
} from 'react-native';
import { Link } from 'expo-router';
import { useEffect, useState } from 'react';
import { api } from '@/constants/Config';
import TopBar from '@/components/TopBar';
import { Colors } from '@/constants/Colors';
import { Ionicons } from '@expo/vector-icons';

interface User { id: number; firstName: string; lastName: string; function?: string }

export default function UsersScreen() {
  const [searchQuery, setSearchQuery] = useState('');
  const [filteredUsers, setFilteredUsers] = useState<User[]>([]);

  useEffect(() => {
    const run = async () => {
      const res = await fetch(api(`/api/users${searchQuery ? `?q=${encodeURIComponent(searchQuery)}` : ''}`));
      const data: User[] = await res.json();
      data.sort((a, b) => {
        const la = (a.lastName || '').localeCompare(b.lastName || '');
        return la !== 0 ? la : (a.firstName || '').localeCompare(b.firstName || '');
      });
      setFilteredUsers(data);
    };
    run();
  }, [searchQuery]);

  const renderUserItem = ({ item }: { item: User }) => (
    <Link href={`details/${item.id}`} asChild>
      <TouchableOpacity style={styles.listItem}>
        <View style={styles.avatarPlaceholder}>
          <Text style={styles.avatarText}>{(item.firstName || '?')[0]}</Text>
        </View>
        <View style={styles.userInfo}>
          <Text style={styles.userName}>
            {item.firstName} {item.lastName}
          </Text>
          <Text style={styles.userFonction}>{item.function || ''}</Text>
        </View>
        <Ionicons name="chevron-forward" size={20} color={Colors.grey} />
      </TouchableOpacity>
    </Link>
  );

  return (
    <SafeAreaView style={styles.container}>
      <TopBar title="Gestion des utilisateurs" />

      <View style={styles.searchContainer}>
        <Ionicons name="search" size={20} color={Colors.grey} style={styles.searchIcon} />
        <TextInput
          style={styles.searchInput}
          placeholder="Rechercher par nom ou prénom..."
          value={searchQuery}
          onChangeText={setSearchQuery}
        />
      </View>

      <FlatList
        data={filteredUsers}
        keyExtractor={(item) => String(item.id)}
        renderItem={renderUserItem}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.listContainer}
        ListEmptyComponent={() => (
          <Text style={styles.emptyText}>Aucun utilisateur trouvé.</Text>
        )}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.light.background },
  searchContainer: {
    flexDirection: 'row', alignItems: 'center', backgroundColor: Colors.lightGrey,
    borderRadius: 10, marginHorizontal: 16, paddingHorizontal: 10, marginVertical: 10,
  },
  searchIcon: { marginRight: 10 },
  searchInput: { flex: 1, height: 40, fontSize: 16 },
  listContainer: { paddingHorizontal: 16, paddingTop: 10, paddingBottom: 20 },
  listItem: { flexDirection: 'row', alignItems: 'center', paddingVertical: 15, borderBottomWidth: StyleSheet.hairlineWidth, borderBottomColor: Colors.lightGrey },
  avatarPlaceholder: { width: 45, height: 45, borderRadius: 22.5, backgroundColor: Colors.primary, justifyContent: 'center', alignItems: 'center', marginRight: 15 },
  avatarText: { color: Colors.white, fontSize: 18, fontWeight: 'bold' },
  userInfo: { flex: 1, justifyContent: 'center' },
  userName: { fontSize: 16, fontWeight: '600', color: Colors.light.text },
  userFonction: { fontSize: 13, color: Colors.grey, marginTop: 2 },
  emptyText: { textAlign: 'center', marginTop: 50, fontSize: 16, color: Colors.grey },
});


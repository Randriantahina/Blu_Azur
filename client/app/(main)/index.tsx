import {
  View,
  Text,
  FlatList,
  StyleSheet,
  Image,
  TouchableOpacity,
  SafeAreaView,
  TextInput,
} from 'react-native';
// NOUVEL IMPORT : Lien d'Expo Router pour la navigation
import { Link } from 'expo-router'; 
import { datas } from '@/data/data';
import { Colors } from '@/constants/Colors';
import { useAuth } from '@/context/AuthContext';
import { useState, useEffect } from 'react';
import { Ionicons } from '@expo/vector-icons';

// --- Définition des Types (inchangée) ---
interface User {
  name: string;
  surname: string;
  fonction: string;
  id: string; 
}

const users: User[] = datas.map((user, index) => ({
  ...user,
  id: `${index}-${user.name}`,
})) as User[];
// --- Fin de la Définition des Types ---

export default function HomeScreen() {
  const { user } = useAuth(); 
  const [searchQuery, setSearchQuery] = useState('');
  const [filteredUsers, setFilteredUsers] = useState<User[]>([]);

  useEffect(() => {
    // 1. Filter by search query (name or surname)
    const filtered = users.filter((u) =>
      u.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      u.surname.toLowerCase().includes(searchQuery.toLowerCase())
    );

    // 2. Sort the filtered results alphabetically by name
    const sorted = filtered.sort((a, b) =>
      a.name.localeCompare(b.name)
    );

    setFilteredUsers(sorted);
  }, [searchQuery]);

  // A simple list item component for better readability
  const renderUserItem = ({ item }: { item: User }) => (
    // MODIFICATION CLÉ : Utiliser Link pour envelopper TouchableOpacity
    <Link href={`details/${item.id}`} asChild>
        <TouchableOpacity style={styles.listItem}>
            <View style={styles.avatarPlaceholder}>
                <Text style={styles.avatarText}>{item.name[0]}</Text>
            </View>
            <View style={styles.userInfo}>
                <Text style={styles.userName}>
                {item.name} {item.surname}
                </Text>
                <Text style={styles.userFonction}>{item.fonction}</Text>
            </View>
            <Ionicons name="chevron-forward" size={20} color={Colors.grey} />
        </TouchableOpacity>
    </Link>
  );

  return (
    <SafeAreaView style={styles.container}>
      {/* NOUVEAU: Bandeau SMUR Pontoise */}
      <View style={styles.topBar}>
        <Text style={styles.topBarText}>SMUR Pontoise</Text>
      </View>

      {/* Header avec "Gestion des utilisateurs" centré */}
      <View style={styles.header}>
        <Text style={styles.appName}>Gestion des utilisateurs</Text>
      </View>

      {/* Search Bar */}
      <View style={styles.searchContainer}>
        <Ionicons
          name="search"
          size={20}
          color={Colors.grey}
          style={styles.searchIcon}
        />
        <TextInput
          style={styles.searchInput}
          placeholder="Rechercher par nom ou prénom..."
          value={searchQuery}
          onChangeText={setSearchQuery}
        />
      </View>

      {/* User List */}
      <FlatList
        data={filteredUsers}
        keyExtractor={(item) => item.id}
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
  container: {
    flex: 1,
    backgroundColor: Colors.light.background,
  },
  
  // NOUVEAU STYLE: Bandeau SMUR Pontoise
  topBar: {
    backgroundColor: Colors.primary, // Utilisation du bleu 'primary' (ou définissez une nouvelle couleur)
    paddingVertical: 10,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 40,
  },
  topBarText: {
    color: Colors.white,
    fontSize: 18,
    fontWeight: 'bold',
  },

  // STYLE MODIFIÉ: Centrer le titre et appliquer le fond bleu ciel
  header: {
    paddingHorizontal: 16,
    paddingVertical: 15, // Augmenté pour un meilleur espacement
    flexDirection: 'row',
    justifyContent: 'center', // Centrage horizontal
    alignItems: 'center',
    backgroundColor: Colors.skyBlue, // Nouvelle couleur bleu ciel
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: Colors.lightGrey,
  },
  appName: {
    fontSize: 22, // Légèrement réduit pour l'espace
    fontWeight: 'bold',
    color: 'black', // Couleur de texte blanche pour le contraste
  },
  
  // Styles non utilisés (supprimés ou conservés et ajustés)
  welcomeText: {
    fontSize: 14,
    color: Colors.grey,
  },
  avatar: {
    width: 0, // Mis à 0 pour le retirer si non utilisé
    height: 0,
    borderRadius: 0,
  },
  
  // Styles de recherche et de liste (inchangés ou légèrement ajustés)
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.lightGrey,
    borderRadius: 10,
    marginHorizontal: 16,
    paddingHorizontal: 10,
    marginVertical: 10,
  },
  searchIcon: {
    marginRight: 10,
  },
  searchInput: {
    flex: 1,
    height: 40,
    fontSize: 16,
  },
  listContainer: {
    paddingHorizontal: 16,
    paddingTop: 10,
    paddingBottom: 20,
  },
  listItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 15,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: Colors.lightGrey,
  },
  avatarPlaceholder: {
    width: 45,
    height: 45,
    borderRadius: 22.5,
    backgroundColor: Colors.primary, 
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 15,
  },
  avatarText: {
    color: Colors.white,
    fontSize: 18,
    fontWeight: 'bold',
  },
  userInfo: {
    flex: 1,
    justifyContent: 'center',
  },
  userName: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.light.text,
  },
  userFonction: {
    fontSize: 13,
    color: Colors.grey,
    marginTop: 2,
  },
  emptyText: {
    textAlign: 'center',
    marginTop: 50,
    fontSize: 16,
    color: Colors.grey,
  }
})
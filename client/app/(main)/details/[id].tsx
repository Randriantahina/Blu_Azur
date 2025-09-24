import {
  View,
  Text,
  StyleSheet,
  Image,
  SafeAreaView,
  TouchableOpacity,
  ScrollView,
  // Modal, // Retiré
} from 'react-native';
import { useLocalSearchParams, useRouter, Stack } from 'expo-router';
// 1. Changer l'import pour utiliser la source de données utilisateurs
import { datas } from '@/data/data';
import { Colors } from '@/constants/Colors';
import { Ionicons } from '@expo/vector-icons';
// import { useState } from 'react'; // Retiré car le state du modal n'est plus nécessaire

// Définition de l'interface User pour la clarté
interface User {
  name: string;
  surname: string;
  fonction: string;
  id: string; 
}

// Assurez-vous que les données importées ont des IDs comme dans l'index.tsx
const USERS: User[] = datas.map((user, index) => ({
  ...user,
  id: `${index}-${user.name}`,
})) as User[];


export default function DetailScreen() {
  // Retrait de la logique de modal et de commande
  // const [modalVisible, setModalVisible] = useState<boolean>(false);
  // const handleOrderPlacement = () => { ... }

  const { id } = useLocalSearchParams();
  const router = useRouter();
  
  // 2. Trouver l'utilisateur par son ID
  const user = USERS.find((u) => u.id === id);

  if (!user) {
    return (
      <SafeAreaView style={styles.container}>
        <Text style={styles.notFoundText}>Utilisateur non trouvé ! (ID: {id})</Text>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color={Colors.primary} />
        </TouchableOpacity>
      </SafeAreaView>
    );
  }

  // Utilisation d'un avatar générique basé sur l'email/ID pour l'image
  const avatarUrl = `https://i.pravatar.cc/300?u=${user.id}`;

  return (
    <View style={styles.container}>
      <Stack.Screen
        options={{
          headerShown: false,
        }}
      />
      
      <ScrollView contentContainerStyle={{ paddingTop: 100 }}>
        {/* 3. Image/Avatar de l'utilisateur */}
        
        
        <View style={styles.content}>
          {/* Nom et Prénom */}
          <Text style={styles.title}>
            {user.name} {user.surname}
          </Text>
          
          {/* Fonction de l'utilisateur */}
          <Text style={styles.fonctionLabel}>Fonction</Text>
          <Text style={styles.fonctionValue}>{user.fonction}</Text>

          {/* Espace pour une description ou des détails supplémentaires */}
          <View style={styles.divider} />
          
          <Text style={styles.descriptionHeader}>Détails et Informations</Text>
          <Text style={styles.description}>
            Ceci est la page de détails pour l'utilisateur. Vous pouvez ajouter ici des informations spécifiques comme le contact, le département ou un historique. Pour l'instant, c'est une description statique.
          </Text>
          
          {/* Ajout d'autres champs si nécessaire */}
          <View style={styles.infoRow}>
            <Ionicons name="mail-outline" size={20} color={Colors.grey} />
            <Text style={styles.infoText}>email.non.defini@{user.surname.toLowerCase()}.com</Text>
          </View>
          <View style={styles.infoRow}>
            <Ionicons name="call-outline" size={20} color={Colors.grey} />
            <Text style={styles.infoText}>+33 1 23 45 67 89</Text>
          </View>
        </View>
      </ScrollView>
      
      {/* Bouton de retour en haut à gauche */}
      <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
        <Ionicons name="arrow-back" size={24} color={Colors.primary} />
      </TouchableOpacity>

      {/* 4. Retrait du pied de page et du bouton de commande */}
      {/* Retrait de la balise Modal */}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.light.background,
  },
  image: {
    width: '100%',
    height: 300,
    // Style de l'image de profil/avatar
  },
  backButton: {
    position: 'absolute',
    top: 40,
    left: 20,
    backgroundColor: Colors.white,
    borderRadius: 20,
    padding: 8,
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    zIndex: 10, // Assure qu'il est au-dessus de l'image
  },
  content: {
    padding: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: Colors.light.text,
    marginBottom: 20,
    textAlign: 'center',
  },
  fonctionLabel: {
    fontSize: 14,
    color: Colors.grey,
    textAlign: 'center',
    marginTop: 5,
  },
  fonctionValue: {
    fontSize: 20,
    fontWeight: '600',
    color: Colors.primary,
    textAlign: 'center',
    marginBottom: 30,
  },
  divider: {
    height: 1,
    backgroundColor: Colors.lightGrey,
    marginVertical: 15,
  },
  descriptionHeader: {
    fontSize: 20,
    fontWeight: 'bold',
    color: Colors.light.text,
    marginBottom: 10,
  },
  description: {
    fontSize: 16,
    lineHeight: 24,
    color: Colors.grey,
    marginBottom: 20,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8,
  },
  infoText: {
    marginLeft: 10,
    fontSize: 16,
    color: Colors.light.text,
  },
  notFoundText: {
    textAlign: 'center',
    marginTop: 50,
    fontSize: 18,
    color: 'red',
  },
  // Retrait de tous les styles liés au footer/orderButton/modal
});
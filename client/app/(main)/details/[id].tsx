import React from 'react';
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
import { api } from '@/constants/Config';
import TopBar from '@/components/TopBar';
import { Colors } from '@/constants/Colors';
import { Ionicons } from '@expo/vector-icons';
// import { useState } from 'react'; // Retiré car le state du modal n'est plus nécessaire

// Définition de l'interface User pour la clarté
interface User { id: number; firstName: string; lastName: string; function?: string; emailPro?: string; phone?: string }


export default function DetailScreen() {
  // Retrait de la logique de modal et de commande
  // const [modalVisible, setModalVisible] = useState<boolean>(false);
  // const handleOrderPlacement = () => { ... }

  const { id } = useLocalSearchParams();
  const router = useRouter();
  
  const [user, setUser] = React.useState<User | null>(null);
  const [edit, setEdit] = React.useState(false);
  const [form, setForm] = React.useState<Partial<User> & { password?: string }>({});
  React.useEffect(() => {
    const run = async () => {
      const res = await fetch(api(`/api/users/${id}`));
      if (res.ok) {
        const u = await res.json();
        setUser(u);
        setForm(u);
      }
    };
    run();
  }, [id]);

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
  const avatarUrl = `https://i.pravatar.cc/300?u=${user?.id}`;

  const save = async () => {
    const res = await fetch(api(`/api/users/${id}`), {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(form),
    });
    if (res.ok) {
      const u = await res.json();
      setUser(u);
      setEdit(false);
    }
  };

  return (
    <View style={styles.container}>
      <TopBar title={user ? `${(user.lastName || '').toUpperCase()} ${user.firstName || ''}` : 'NOM Prénom'} />
      <Stack.Screen
        options={{
          headerShown: false,
        }}
      />
      
      <ScrollView contentContainerStyle={{ paddingTop: 100 }}>
        {/* 3. Image/Avatar de l'utilisateur */}
        
        
        <View style={styles.content}>
          {/* Nom et Prénom */}
          {edit ? (
            <View>
              <TextInput style={styles.input} placeholder="Prénom" value={form.firstName || ''} onChangeText={(t)=>setForm(p=>({...p, firstName:t}))} />
              <TextInput style={styles.input} placeholder="Nom" value={form.lastName || ''} onChangeText={(t)=>setForm(p=>({...p, lastName:t}))} />
            </View>
          ) : (
            <Text style={styles.title}>
              {user.firstName} {user.lastName}
            </Text>
          )}
          
          {/* Fonction de l'utilisateur */}
          <Text style={styles.fonctionLabel}>Fonction</Text>
          {edit ? (
            <TextInput style={styles.input} placeholder="Fonction" value={form.function || ''} onChangeText={(t)=>setForm(p=>({...p, function:t}))} />
          ) : (
            <Text style={styles.fonctionValue}>{user.function || ''}</Text>
          )}

          {/* Espace pour une description ou des détails supplémentaires */}
          <View style={styles.divider} />
          
          <Text style={styles.descriptionHeader}>Détails et Informations</Text>
          <Text style={styles.description}>
            Ceci est la page de détails pour l'utilisateur. Vous pouvez ajouter ici des informations spécifiques comme le contact, le département ou un historique. Pour l'instant, c'est une description statique.
          </Text>
          
          {/* Ajout d'autres champs si nécessaire */}
          <View style={styles.infoRow}>
            <Ionicons name="mail-outline" size={20} color={Colors.grey} />
            {edit ? (
              <TextInput style={[styles.input,{flex:1, marginBottom:0}]}
                placeholder="Email pro"
                value={form.emailPro || ''}
                onChangeText={(t)=>setForm(p=>({...p, emailPro:t}))}
              />
            ) : (
              <Text style={styles.infoText}>{user.emailPro || 'email.indisponible'}</Text>
            )}
          </View>
          <View style={styles.infoRow}>
            <Ionicons name="call-outline" size={20} color={Colors.grey} />
            {edit ? (
              <TextInput style={[styles.input,{flex:1, marginBottom:0}]}
                placeholder="Téléphone"
                value={form.phone || ''}
                onChangeText={(t)=>setForm(p=>({...p, phone:t}))}
                keyboardType="phone-pad"
              />
            ) : (
              <Text style={styles.infoText}>{user.phone || 'N/A'}</Text>
            )}
          </View>

          {edit ? (
            <View style={{ gap: 10, marginTop: 10 }}>
              <TextInput style={styles.input} placeholder="Nouveau mot de passe (optionnel)" secureTextEntry value={form.password || ''} onChangeText={(t)=>setForm(p=>({...p, password:t}))} />
              <TouchableOpacity style={styles.saveBtn} onPress={save}><Text style={styles.saveBtnText}>Enregistrer</Text></TouchableOpacity>
              <TouchableOpacity style={styles.cancelBtn} onPress={()=>{setEdit(false); setForm(user!);}}><Text style={styles.cancelBtnText}>Annuler</Text></TouchableOpacity>
            </View>
          ) : (
            <TouchableOpacity style={styles.editBtn} onPress={()=>setEdit(true)}>
              <Text style={styles.editBtnText}>Modifier</Text>
            </TouchableOpacity>
          )}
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
  input: {
    height: 48,
    backgroundColor: Colors.lightGrey,
    borderRadius: 10,
    paddingHorizontal: 12,
    borderWidth: 1,
    borderColor: '#E0E0E0',
    marginBottom: 10,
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
  editBtn: { backgroundColor: Colors.primary, paddingVertical: 12, borderRadius: 8, alignItems: 'center' },
  editBtnText: { color: Colors.white, fontWeight: 'bold' },
  saveBtn: { backgroundColor: Colors.primary, paddingVertical: 12, borderRadius: 8, alignItems: 'center' },
  saveBtnText: { color: Colors.white, fontWeight: 'bold' },
  cancelBtn: { borderWidth: 1, borderColor: Colors.primary, paddingVertical: 12, borderRadius: 8, alignItems: 'center' },
  cancelBtnText: { color: Colors.primary, fontWeight: 'bold' },
});

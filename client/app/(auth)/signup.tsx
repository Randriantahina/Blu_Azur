import { useState } from 'react';
import { View, Text, StyleSheet, SafeAreaView, TouchableOpacity, TextInput, Alert, KeyboardAvoidingView, Platform } from 'react-native';
import { Link, useRouter } from 'expo-router';
import { Colors } from '@/constants/Colors';
import TopBar from '@/components/TopBar';
import { Ionicons } from '@expo/vector-icons';
import { useAuth } from '@/context/AuthContext';

export default function SignUpScreen() {
  const { signup } = useAuth();
  const router = useRouter();
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');

  const handleSignup = async () => {
    if (!identifier || !password) return Alert.alert('Champs requis', "Identifiant et mot de passe sont obligatoires");
    const ok = await signup({ identifier, password, firstName, lastName });
    if (ok) {
      Alert.alert('Compte créé', 'Vous pouvez vous connecter.');
      router.replace('/(auth)/login');
    } else Alert.alert('Erreur', "Création du compte impossible");
  };

  return (
    <SafeAreaView style={styles.container}>
      <TopBar />
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={styles.content}>
        <Ionicons name="person-add-outline" size={80} color={Colors.primary} style={styles.logo} />
        <Text style={styles.title}>Créer un compte</Text>

        <TextInput style={styles.input} placeholder="Prénom" value={firstName} onChangeText={setFirstName} />
        <TextInput style={styles.input} placeholder="Nom" value={lastName} onChangeText={setLastName} />
        <TextInput style={styles.input} placeholder="Identifiant (email)" autoCapitalize="none" value={identifier} onChangeText={setIdentifier} />
        <TextInput style={styles.input} placeholder="Mot de passe" secureTextEntry value={password} onChangeText={setPassword} />

        <TouchableOpacity style={styles.button} onPress={handleSignup}>
          <Text style={styles.buttonText}>S'inscrire</Text>
        </TouchableOpacity>

        <Link href="/(auth)/login" asChild>
          <TouchableOpacity style={styles.linkContainer}>
            <Text style={styles.linkText}>Déjà un compte ? <Text style={styles.linkTextBold}>Se connecter</Text></Text>
          </TouchableOpacity>
        </Link>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.light.background },
  content: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 20 },
  logo: { marginBottom: 20 },
  title: { fontSize: 28, fontWeight: 'bold', color: Colors.light.text, marginBottom: 20 },
  input: { width: '100%', height: 50, backgroundColor: Colors.lightGrey, borderRadius: 10, paddingHorizontal: 15, marginBottom: 12, fontSize: 16, borderWidth: 1, borderColor: '#E0E0E0' },
  button: { width: '100%', backgroundColor: Colors.primary, paddingVertical: 15, borderRadius: 10, alignItems: 'center', marginTop: 10 },
  buttonText: { color: Colors.white, fontSize: 18, fontWeight: 'bold' },
  linkContainer: { marginTop: 20 },
  linkText: { color: Colors.grey, fontSize: 14 },
  linkTextBold: { color: Colors.primary, fontWeight: 'bold' },
});

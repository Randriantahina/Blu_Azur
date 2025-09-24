import { useState } from 'react';
import { View, Text, StyleSheet, SafeAreaView, TextInput, TouchableOpacity, Alert } from 'react-native';
import { Colors } from '@/constants/Colors';
import { api } from '@/constants/Config';
import TopBar from '@/components/TopBar';
import { useRouter } from 'expo-router';

export default function ForgotPassword() {
  const [identifier, setIdentifier] = useState('');
  const [token, setToken] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const router = useRouter();

  const requestToken = async () => {
    const res = await fetch(api('/api/forgot-password'), { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ identifier }) });
    const data = await res.json();
    if (res.ok) {
      setToken(data.token || '');
      Alert.alert('Email envoyé', 'Token affiché pour dev: ' + (data.token || '(voir email)'));
    } else Alert.alert('Erreur', data.error || 'Impossible');
  };

  const reset = async () => {
    const res = await fetch(api('/api/reset-password'), { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ token, newPassword }) });
    const data = await res.json();
    if (res.ok) { Alert.alert('Réinitialisé', 'Mot de passe mis à jour'); router.back(); }
    else Alert.alert('Erreur', data.error || 'Impossible');
  };

  return (
    <SafeAreaView style={styles.container}>
      <TopBar />
      <Text style={styles.title}>Mot de passe oublié</Text>
      <TextInput style={styles.input} placeholder="Identifiant ou email" value={identifier} onChangeText={setIdentifier} />
      <TouchableOpacity style={styles.button} onPress={requestToken}><Text style={styles.buttonText}>Demander un lien</Text></TouchableOpacity>

      <View style={{ height: 20 }} />
      <Text style={styles.subtitle}>Réinitialiser avec le token</Text>
      <TextInput style={styles.input} placeholder="Token" value={token} onChangeText={setToken} />
      <TextInput style={styles.input} placeholder="Nouveau mot de passe" secureTextEntry value={newPassword} onChangeText={setNewPassword} />
      <TouchableOpacity style={styles.buttonOutline} onPress={reset}><Text style={styles.buttonOutlineText}>Réinitialiser</Text></TouchableOpacity>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: Colors.light.background },
  title: { fontSize: 24, fontWeight: 'bold', color: Colors.light.text, marginBottom: 16 },
  subtitle: { fontSize: 16, color: Colors.grey, marginBottom: 8 },
  input: { height: 50, borderRadius: 10, backgroundColor: Colors.lightGrey, paddingHorizontal: 12, marginBottom: 10, borderWidth: 1, borderColor: '#E0E0E0' },
  button: { backgroundColor: Colors.primary, paddingVertical: 14, borderRadius: 10, alignItems: 'center' },
  buttonText: { color: Colors.white, fontWeight: 'bold' },
  buttonOutline: { borderWidth: 1, borderColor: Colors.primary, paddingVertical: 14, borderRadius: 10, alignItems: 'center' },
  buttonOutlineText: { color: Colors.primary, fontWeight: 'bold' },
});

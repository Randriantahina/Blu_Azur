import { Tabs } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '@/constants/Colors';

export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: Colors.primary,
        headerShown: false,
        tabBarStyle: {
          borderTopWidth: 0,
          elevation: 0, // for android
          shadowOpacity: 0, // for ios
          backgroundColor: Colors.light.background,
          paddingTop: 5,
        },
      }}
    >
      {/* 1. Onglet Utilisateurs / Équipes (index.tsx) */}
      <Tabs.Screen
        name="index"
        options={{
          // J'utilise "Utilisateurs" comme titre principal
          title: 'Utilisateurs',
          tabBarIcon: ({ color, focused }) => (
            <Ionicons
              size={24}
              // Icône PEOPLE pour l'affichage de listes d'utilisateurs
              name={focused ? 'people' : 'people-outline'} 
              color={color}
            />
          ),
        }}
      />
      
      {/* 2. Onglet Profil (profile.tsx) */}
      <Tabs.Screen
        name="equipes"
        options={{
          title: 'Profil',
          tabBarIcon: ({ color, focused }) => (
            <Ionicons
              size={24}
              // Icône PERSON pour le profil
              name={focused ? 'person' : 'person-outline'}
              color={color}
            />
          ),
        }}
      />
	  <Tabs.Screen
        name="commandes"
        options={{
          title: 'Profil',
          tabBarIcon: ({ color, focused }) => (
            <Ionicons
              size={24}
              // Icône PERSON pour le profil
              name={focused ? 'person' : 'person-outline'}
              color={color}
            />
          ),
        }}
      />
      
      {/* 3. L'écran de détails (details/[id].tsx) est masqué */}
      <Tabs.Screen
        name="details/[id]"
        options={{
          href: null,
        }}
      />
    </Tabs>
  );
}
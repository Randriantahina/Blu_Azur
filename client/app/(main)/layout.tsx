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
      {/* 1. Bureau (index.tsx) */}
      <Tabs.Screen
        name="index"
        options={{
          title: 'Bureau',
          tabBarIcon: ({ color, focused }) => (
            <Ionicons
              size={24}
              name={focused ? 'home' : 'home-outline'} 
              color={color}
            />
          ),
        }}
      />

      {/* 2. Onglet Équipes */}
      <Tabs.Screen
        name="equipes"
        options={{
          title: 'Équipes',
          tabBarIcon: ({ color, focused }) => (
            <Ionicons
              size={24}
              name={focused ? 'people-circle' : 'people-circle-outline'}
              color={color}
            />
          ),
        }}
      />
	  <Tabs.Screen
        name="commandes"
        options={{
          title: 'Commandes',
          tabBarIcon: ({ color, focused }) => (
            <Ionicons
              size={24}
              name={focused ? 'cart' : 'cart-outline'}
              color={color}
            />
          ),
        }}
      />

      {/* 4. Utilisateurs (liste) */}
      <Tabs.Screen
        name="users"
        options={{
          title: 'Utilisateurs',
          tabBarIcon: ({ color, focused }) => (
            <Ionicons size={24} name={focused ? 'people' : 'people-outline'} color={color} />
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

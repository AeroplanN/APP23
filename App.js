// App.js (Final et Corrigé)
import React from 'react';
import { Image, TouchableOpacity, Text } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';

// Importer TOUS les écrans
import SignupScreen from './screens/SignupScreen';
import LoginScreen from './screens/LoginScreen';
import HomeScreen from './screens/HomeScreen';
import DetailScreen from './screens/DetailScreen';
import SettingsScreen from './screens/SettingsScreen';
import FavoritesScreen from './screens/FavoritesScreen';
import ApiContentScreen from './screens/ApiContentScreen';
import NotificationsScreen from './screens/NotificationsScreen';
const Stack = createStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="Signup"
        screenOptions={{
          headerStyle: { backgroundColor: '#4A90E2' },
          headerTintColor: 'white',
          headerTitleStyle: { fontWeight: 'bold' }
        }}
      >
        {/* Écrans déjà présents */}
        <Stack.Screen name="Signup" component={SignupScreen} options={{ title: 'Inscription' }} />
        <Stack.Screen name="Login" component={LoginScreen} options={{ title: 'Connexion' }} />

        {/* Écran Home avec son headerRight corrigé */}
        <Stack.Screen
          name="Home"
          component={HomeScreen}
          options={({ navigation }) => ({
            headerTitle: () => <Image source={{ uri: 'https://img.icons8.com/color/48/000000/lotus-flower.png' }} style={{ width: 40, height: 40 }} />,
            headerRight: () => (
              <TouchableOpacity onPress={() => navigation.navigate('Settings')} style={{ marginRight: 15 }}>
                <Text style={{ fontSize: 28, color: 'white' }}>⚙️</Text>
              </TouchableOpacity>
            ),
          })}
        />

        {/* LES ÉCRANS MANQUANTS À AJOUTER */}
        <Stack.Screen
          name="Detail"
          component={DetailScreen}
          options={({ route }) => ({ title: route.params.meditation.title })}
        />
        <Stack.Screen name="Settings" component={SettingsScreen} options={{ title: 'Paramètres' }} />
        <Stack.Screen name="Favorites" component={FavoritesScreen} options={{ title: 'Mes Favoris' }} />
        <Stack.Screen name="ApiContent" component={ApiContentScreen} options={{ title: 'Citation du Jour' }} />
        <Stack.Screen name="Notifications" component={NotificationsScreen} options={{ title: 'Notifications' }} />

      </Stack.Navigator>
    </NavigationContainer>
  );
}

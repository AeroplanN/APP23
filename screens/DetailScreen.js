// screens/DetailScreen.js (mis à jour)
import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Alert } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

const DetailScreen = ({ route }) => {
  const { meditation } = route.params;

  // Tâche 16: Code gérant AsyncStorage
  const addToFavorites = async () => {
    try {
      const existingFavorites = await AsyncStorage.getItem('favorites');
      let newFavorites = existingFavorites ? JSON.parse(existingFavorites) : [];

      if (!newFavorites.includes(meditation.id)) {
        newFavorites.push(meditation.id);
        await AsyncStorage.setItem('favorites', JSON.stringify(newFavorites));
        Alert.alert('Succès', `${meditation.title} ajouté aux favoris !`);
        console.log('AsyncStorage mis à jour :', newFavorites); // Pour Tâche 17
      } else {
        Alert.alert('Info', 'Déjà dans vos favoris.');
      }
    } catch (error) {
      Alert.alert('Erreur', 'Impossible de sauvegarder.');
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{meditation.title}</Text>
      <Text style={styles.description}>{meditation.description}</Text>
      <TouchableOpacity style={styles.favoriteButton} onPress={addToFavorites}>
        <Text style={styles.buttonText}>❤️ Ajouter aux favoris</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: 'white' },
  title: { fontSize: 24, fontWeight: 'bold', marginBottom: 15 },
  description: { fontSize: 18, color: '#666', lineHeight: 26, marginBottom: 30 },
  favoriteButton: { backgroundColor: '#FF6B6B', padding: 15, borderRadius: 10, alignItems: 'center' },
  buttonText: { color: 'white', fontSize: 16, fontWeight: 'bold' },
});

export default DetailScreen;

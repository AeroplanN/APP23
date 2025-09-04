// screens/FavoritesScreen.js
import React, { useState, useEffect } from 'react';
import { View, Text, FlatList, StyleSheet } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useIsFocused } from '@react-navigation/native';

// Ces données devraient idéalement venir d'un fichier partagé
const ALL_MEDITATIONS = [
    { id: '1', title: 'Méditation du matin' },
    { id: '2', title: 'Méditation du soir' },
    { id: '3', title: 'Focus et Concentration' },
];

const FavoritesScreen = () => {
  const [favorites, setFavorites] = useState([]);
  const isFocused = useIsFocused(); // Ce hook permet de rafraîchir la page

  const loadFavorites = async () => {
    try {
      const favoriteIdsJSON = await AsyncStorage.getItem('favorites');
      if (favoriteIdsJSON !== null) {
        const favoriteIds = JSON.parse(favoriteIdsJSON);
        console.log("IDs lus depuis AsyncStorage:", favoriteIds); // Pour Tâche 17 & 18
        const favoriteMeditations = ALL_MEDITATIONS.filter(med => favoriteIds.includes(med.id));
        setFavorites(favoriteMeditations);
      }
    } catch (error) { console.error('Erreur chargement favoris', error); }
  };

  useEffect(() => {
    if (isFocused) {
      loadFavorites();
    }
  }, [isFocused]);

  return (
    <View style={styles.container}>
      {favorites.length === 0 ? (
        <Text style={styles.emptyText}>Aucun favori pour le moment.</Text>
      ) : (
        <FlatList
          data={favorites}
          keyExtractor={item => item.id}
          renderItem={({ item }) => <Text style={styles.item}>{item.title}</Text>}
        />
      )}
    </View>
  );
};
const styles = StyleSheet.create({
    container: { flex: 1, padding: 20 },
    item: { fontSize: 18, padding: 15, borderBottomWidth: 1, borderBottomColor: '#eee' },
    emptyText: { textAlign: 'center', marginTop: 20, fontSize: 16, color: 'gray'}
});
export default FavoritesScreen;

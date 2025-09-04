// screens/HomeScreen.js
import React from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet } from 'react-native';

const MEDITATIONS = [
  { id: '1', title: 'Méditation du matin', description: 'Une séance guidée pour bien commencer la journée.' },
  { id: '2', title: 'Méditation du soir', description: 'Détendez-vous et préparez-vous pour une nuit de sommeil paisible.' },
  { id: '3', title: 'Focus et Concentration', description: 'Améliorez votre concentration avec cette méditation ciblée.' },
];

const HomeScreen = ({ navigation }) => {
  const renderItem = ({ item }) => (
    <TouchableOpacity
      style={styles.itemContainer}
      onPress={() => navigation.navigate('Detail', { meditation: item })}
    >
      <Text style={styles.itemTitle}>{item.title}</Text>
      <Text style={styles.arrowIcon}>→</Text>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <FlatList
        data={MEDITATIONS}
        keyExtractor={item => item.id}
        renderItem={renderItem} // On utilise la fonction définie juste au-dessus
      />
    </View>
  );
};


const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: 'white' },
  itemContainer: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 20, borderBottomWidth: 1, borderBottomColor: '#F0F0F0' },
  itemTitle: { fontSize: 18 },
  arrowIcon: { fontSize: 24, color: '#4A90E2' },
});

export default HomeScreen;

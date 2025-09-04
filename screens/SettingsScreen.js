// screens/SettingsScreen.js
import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Alert } from 'react-native';

// Tâches 21, 24, 26 pointent vers ce fichier
const SettingsScreen = ({ navigation }) => {
  // Tâche 23: Options du menu
  const menuItems = [
    { title: 'Profil', action: () => Alert.alert('Profil', 'Page de profil à venir.') },
    { title: 'Notifications', action: () => navigation.navigate('Notifications') },
    { title: 'Thème', action: () => Alert.alert('Thème', 'Changement de thème à venir.') },
    { title: 'Favoris', action: () => navigation.navigate('Favorites') },
    { title: 'Citation du Jour', action: () => navigation.navigate('ApiContent') },
    { title: 'Se déconnecter', action: () => navigation.popToTop() },
  ];

  return (
    <View style={styles.container}>
      {menuItems.map((item, index) => (
        <TouchableOpacity key={index} style={styles.option} onPress={item.action}>
          <Text style={styles.optionText}>{item.title}</Text>
        </TouchableOpacity>
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F0F4F8', paddingTop: 20 },
  option: { backgroundColor: 'white', padding: 20, borderBottomWidth: 1, borderBottomColor: '#DDD' },
  optionText: { fontSize: 18 },
});

export default SettingsScreen;

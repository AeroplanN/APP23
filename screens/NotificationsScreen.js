// screens/NotificationsScreen.js
import React from 'react';
import { View, Text, Button, Alert, StyleSheet, Platform } from 'react-native';
import * as Notifications from 'expo-notifications';

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: true,
    shouldSetBadge: false,
  }),
});

const NotificationsScreen = () => {
  // Tâche 27: Code de configuration de la notification
  const scheduleNotification = async () => {
    const { status } = await Notifications.requestPermissionsAsync();
    if (status !== 'granted') {
      Alert.alert('Permission refusée', 'Impossible de programmer une notification sans permission.');
      return;
    }

    await Notifications.scheduleNotificationAsync({
      content: {
        title: "🧘 C'est l'heure de votre méditation !",
        body: 'Prenez 5 minutes pour vous recentrer et respirer.',
      },
      trigger: { seconds: 5 }, // Notification dans 5 secondes
    });

    Alert.alert(
      'Notification planifiée',
      'Elle arrivera dans 5 secondes. Mettez l\'app en arrière-plan pour la voir apparaître.'
    );
  };

  return (
    <View style={styles.container}>
      <Text style={styles.text}>Planifiez une notification de rappel pour votre prochaine session de méditation.</Text>
      <Button
        title="Tester la notification"
        onPress={scheduleNotification}
      />
    </View>
  );
};

const styles = StyleSheet.create({
    container: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 20 },
    text: { fontSize: 16, textAlign: 'center', marginBottom: 20 }
});

export default NotificationsScreen;

// screens/ApiContentScreen.js
import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ActivityIndicator, TouchableOpacity } from 'react-native';

const ApiContentScreen = () => {
  const [quote, setQuote] = useState({ content: '', author: '' });
  const [loading, setLoading] = useState(true);

  const fetchQuote = async () => {
    setLoading(true);
    try {
      const response = await fetch('https://api.quotable.io/random');
      const data = await response.json();
      setQuote({ content: data.content, author: data.author });
    } catch (error) {
      setQuote({ content: 'Impossible de charger la citation.', author: 'Erreur' });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchQuote();
  }, []);

  return (
    <View style={styles.container}>
      {loading ? (
        <ActivityIndicator size="large" color="#4A90E2" />
      ) : (
        <>
          <Text style={styles.quote}>"{quote.content}"</Text>
          <Text style={styles.author}>- {quote.author}</Text>
          <TouchableOpacity style={styles.button} onPress={fetchQuote}>
             <Text style={styles.buttonText}>Nouvelle citation</Text>
          </TouchableOpacity>
        </>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 20, backgroundColor: '#E8F0F2' },
  quote: { fontSize: 22, fontStyle: 'italic', textAlign: 'center', marginBottom: 10 },
  author: { fontSize: 18, textAlign: 'right', width: '90%', marginBottom: 30 },
  button: { backgroundColor: '#4A90E2', paddingVertical: 10, paddingHorizontal: 20, borderRadius: 8 },
  buttonText: { color: 'white', fontSize: 16 }
});

export default ApiContentScreen;

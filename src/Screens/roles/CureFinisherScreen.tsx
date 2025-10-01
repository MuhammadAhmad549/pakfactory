import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

const CureFinisherScreen = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>Welcome Cure Finisher 👑</Text>
    </View>
  );
};


const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  text: { fontSize: 22, fontWeight: 'bold' },
});

export default CureFinisherScreen;

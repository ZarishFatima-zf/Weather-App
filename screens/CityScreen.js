import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function CityScreen({ route }) {
  const { city } = route.params || {};
  return (
    <View style={styles.container}>
      <Text style={styles.text}>Selected City: {city || 'No city selected'}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  text: { fontSize: 18 },
});

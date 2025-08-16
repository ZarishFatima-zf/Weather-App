import React from 'react';
import { View, Text, StyleSheet, Image } from 'react-native';

export default function WeatherCard({ weather }) {
  return (
    <View style={styles.card}>
      <Text style={styles.city}>{weather.name}</Text>
      <Image
        style={styles.icon}
        source={{ uri: `https://openweathermap.org/img/wn/${weather.weather[0].icon}@4x.png` }}
      />
      <Text style={styles.temp}>{Math.round(weather.main.temp)}°</Text>
      <Text style={styles.desc}>{weather.weather[0].description}</Text>
      <Text style={styles.details}>
        Feels like {Math.round(weather.main.feels_like)}°, Humidity: {weather.main.humidity}%
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { alignItems: 'center', padding: 20 },
  city: { fontSize: 26, fontWeight: 'bold', color: '#fff' },
  icon: { width: 120, height: 120 },
  temp: { fontSize: 48, color: '#fff', fontWeight: 'bold' },
  desc: { fontSize: 20, color: '#fff', textTransform: 'capitalize' },
  details: { fontSize: 16, color: '#eee', marginTop: 5 }
});

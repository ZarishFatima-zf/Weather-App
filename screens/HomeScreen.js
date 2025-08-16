import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, Button, StyleSheet } from 'react-native';
import { getWeatherByCity } from '../api/weatherApi'; // path to your API file

export default function HomeScreen({ navigation }) {
  const [city, setCity] = useState('Karachi');
  const [weather, setWeather] = useState(null);

  const fetchWeather = async () => {
    const data = await getWeatherByCity(city);
    setWeather(data);
  };

  useEffect(() => {
    fetchWeather();
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Weather App</Text>
      <TextInput
        style={styles.input}
        placeholder="Enter city"
        value={city}
        onChangeText={setCity}
      />
      <Button title="Search" onPress={fetchWeather} />
      {weather && (
        <View style={styles.weatherBox}>
          <Text style={styles.temp}>{weather.main.temp}°C</Text>
          <Text>{weather.weather[0].description}</Text>
        </View>
      )}
      <Button
        title="Go to Forecast"
        onPress={() => navigation.navigate('Forecast', { city })}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#f5f5f5' },
  title: { fontSize: 22, fontWeight: 'bold', marginBottom: 10 },
  input: { borderWidth: 1, padding: 10, marginBottom: 10 },
  weatherBox: { marginTop: 20 },
  temp: { fontSize: 28, fontWeight: 'bold' },
});

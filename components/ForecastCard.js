import React, { useState, useEffect } from 'react';
import { View, Text, FlatList, StyleSheet } from 'react-native';
import { getForecastByCity } from '../api/weatherApi';

export default function ForecastScreen({ route }) {
  const { city } = route.params;
  const [forecast, setForecast] = useState([]);

  const fetchForecast = async () => {
    const data = await getForecastByCity(city);
    setForecast(data.list);
  };

  useEffect(() => {
    fetchForecast();
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>5-Day Forecast for {city}</Text>
      <FlatList
        data={forecast}
        keyExtractor={(item, index) => index.toString()}
        renderItem={({ item }) => (
          <View style={styles.item}>
            <Text>{item.dt_txt}</Text>
            <Text>{item.main.temp}°C</Text>
            <Text>{item.weather[0].description}</Text>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 10 },
  title: { fontSize: 20, marginBottom: 10 },
  item: { padding: 10, borderBottomWidth: 1 },
});

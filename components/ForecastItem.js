import React from 'react';
import { View, Text, StyleSheet, Image } from 'react-native';

export default function ForecastItem({ item }) {
  return (
    <View style={styles.item}>
      <Text style={styles.date}>{item.dt_txt.split(" ")[0]}</Text>
      <Image
        style={styles.icon}
        source={{ uri: `https://openweathermap.org/img/wn/${item.weather[0].icon}@2x.png` }}
      />
      <Text style={styles.temp}>{Math.round(item.main.temp)}°</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  item: { alignItems: 'center', padding: 10 },
  date: { color: '#fff' },
  icon: { width: 50, height: 50 },
  temp: { color: '#fff', fontSize: 16 }
});

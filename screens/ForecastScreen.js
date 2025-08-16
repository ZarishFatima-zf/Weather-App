import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Dimensions } from 'react-native';
import { getForecastByCity } from '../api/weatherApi';
import { LineChart } from 'react-native-chart-kit';

export default function ForecastScreen() {
  const [forecast, setForecast] = useState(null);

  useEffect(() => {
    fetchForecast();
  }, []);

  const fetchForecast = async () => {
    const data = await getForecastByCity('Karachi');
    setForecast(data);
  };

  if (!forecast) {
    return <Text>Loading forecast...</Text>;
  }

  const temps = forecast.list.slice(0, 6).map(item => item.main.temp);
  const labels = forecast.list.slice(0, 6).map(item => item.dt_txt.split(' ')[1].slice(0, 5));

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>3-Day Forecast</Text>
      <LineChart
        data={{
          labels: labels,
          datasets: [{ data: temps }]
        }}
        width={Dimensions.get('window').width - 30}
        height={220}
        yAxisSuffix="°C"
        chartConfig={{
          backgroundColor: '#fff',
          backgroundGradientFrom: '#2193b0',
          backgroundGradientTo: '#6dd5ed',
          decimalPlaces: 1,
          color: (opacity = 1) => `rgba(255, 255, 255, ${opacity})`
        }}
        bezier
        style={{ borderRadius: 8 }}
      />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 15 },
  title: { fontSize: 20, fontWeight: 'bold', marginBottom: 15 }
});

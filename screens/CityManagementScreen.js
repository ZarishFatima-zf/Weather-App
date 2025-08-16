import React, { useState } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity, FlatList } from 'react-native';

export default function CityManagementScreen({ navigation }) {
  const [cities, setCities] = useState([]);
  const [newCity, setNewCity] = useState('');
  const [newCountry, setNewCountry] = useState('');

  const addCity = () => {
    if (newCity && newCountry) {
      setCities([...cities, { city: newCity, country: newCountry }]);
      setNewCity('');
      setNewCountry('');
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.label}>Add City</Text>
      <TextInput style={styles.input} value={newCity} onChangeText={setNewCity} placeholder="City" />
      <TextInput style={styles.input} value={newCountry} onChangeText={setNewCountry} placeholder="Country Code" />

      <TouchableOpacity style={styles.addBtn} onPress={addCity}>
        <Text style={styles.btnText}>➕ Add</Text>
      </TouchableOpacity>

      <FlatList
        data={cities}
        keyExtractor={(item, index) => index.toString()}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.cityItem}
            onPress={() => navigation.navigate('Weather', { city: item.city, country: item.country })}
          >
            <Text style={styles.cityText}>{item.city}, {item.country}</Text>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#121212', padding: 20 },
  label: { color: '#fff', marginBottom: 5 },
  input: { backgroundColor: '#333', color: '#fff', padding: 10, borderRadius: 5, marginBottom: 10 },
  addBtn: { backgroundColor: '#2196F3', padding: 10, borderRadius: 5, alignItems: 'center' },
  btnText: { color: '#fff', fontWeight: 'bold' },
  cityItem: { padding: 15, backgroundColor: '#333', borderRadius: 5, marginTop: 10 },
  cityText: { color: '#fff', fontSize: 16 }
});

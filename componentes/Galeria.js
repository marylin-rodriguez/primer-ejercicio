import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

const Galeria = () => {
  return (
    <View style={styles.contenedor}>

      {/* Categoría 1 */}
      <View style={styles.tarjeta}>
        <Text style={styles.titulo}>Animales</Text>
        <Text style={styles.contenido}>🐶 🐱 🐰</Text>
      </View>

      {/* Categoría 2 */}
      <View style={styles.tarjeta}>
        <Text style={styles.titulo}>Comida</Text>
        <Text style={styles.contenido}>🍔 🍕 🍩</Text>
      </View>

      {/* Categoría 3 */}
      <View style={styles.tarjeta}>
        <Text style={styles.titulo}>Objetos</Text>
        <Text style={styles.contenido}>📱 💻 🎧</Text>
      </View>

    </View>
  );
};

const styles = StyleSheet.create({
  contenedor: {
    padding: 10,
    marginTop: 50  },
  tarjeta: {
    backgroundColor: '#fff',
    padding: 15,
    marginVertical: 8,
    borderRadius: 10,
  },
  titulo: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 5,
  },
  contenido: {
    fontSize: 20,
  },
});

export default Galeria;
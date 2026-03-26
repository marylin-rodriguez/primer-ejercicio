import React from 'react';
import { View, StyleSheet } from 'react-native';

import Galeria from './componentes/Galeria';

export default function App() {
  return (
    <View style={styles.container}>
      <Galeria />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    backgroundColor: '#f2f2f2',
  },
});


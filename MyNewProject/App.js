// App.js
import React from 'react';
import { SafeAreaView, StyleSheet } from 'react-native';
import CounterApp from './CounterApp'; // Adjust the path as needed
import ColorChangerApp from './ColorChangerApp';

const App = () => {
  return (
    <SafeAreaView style={styles.container}>
      <CounterApp />
      <ColorChangerApp />
      
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
});

export default App;
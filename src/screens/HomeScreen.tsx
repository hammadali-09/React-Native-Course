import { View, Text, StyleSheet, Button, } from 'react-native'
import React from 'react'

const HomeScreen = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>🏠 Welcome to My App!</Text>
      <Button title='Tap here'/>
      
    </View>
  )
}

const styles = StyleSheet.create({
  container: {flex: 1, justifyContent: 'center', alignItems: 'center'},
  title: {fontSize: 22, color: '#000'},
});

export default HomeScreen
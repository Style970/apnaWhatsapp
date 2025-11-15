import { StyleSheet, Text, View } from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context'
import { Link } from 'expo-router';

export default function Modal() {

  return (
    <SafeAreaView style={styles.container}>
      <Text>Modal screen</Text>
    
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
});

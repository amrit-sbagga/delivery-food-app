import { ScrollView, StyleSheet } from 'react-native'
import React from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import Colors from '../constants/Colors';

const Page = () => {
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={{ paddingBottom: 40 }}>

      </ScrollView>
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
    container: {
      top: 50,
      backgroundColor: Colors.lightGrey,
    },
    header: {
      fontSize: 18,
      fontWeight: 'bold',
      marginTop: 16,
      marginBottom: 8,
      paddingHorizontal: 16,
    },
  });

export default Page;
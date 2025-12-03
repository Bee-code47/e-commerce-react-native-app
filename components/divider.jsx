import { StyleSheet, Text, View } from 'react-native'
import React from 'react'

const Divider = () => {
  return (
    <View style={styles.divider}>
      
    </View>
  )
}

export default Divider

const styles = StyleSheet.create({
    divider:{
        height:2,
        backgroundColor:'gray',
        flex:1
    }
})
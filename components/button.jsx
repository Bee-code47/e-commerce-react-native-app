import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { Link } from 'expo-router'

const Xbutton = ({text,textColor,backgroundColor,href}) => {
  return (
    <Link href={href}>
    <View style={[styles.container,{backgroundColor:backgroundColor}]}>
      <Text style={{color:textColor,fontWeight:'700'}}>{text}</Text>
    </View>
    </Link>
    
  )
}

export default Xbutton

const styles = StyleSheet.create({
    container:{
        height:50,
        width:120,
        borderRadius:15,
        justifyContent:'center',
        alignItems:'center',
    }
})
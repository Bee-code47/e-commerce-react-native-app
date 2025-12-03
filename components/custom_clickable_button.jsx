import { Pressable, StyleSheet, Text, View } from 'react-native'
import React from 'react'

const CustomClickableButton = ({onPress,btnColor,borderColor,title,titleColor='white'}) => {
  return (
    <Pressable onPress={()=>onPress}>
      <View style={[styles.button,{backgroundColor:btnColor??'transparent',borderColor:borderColor??btnColor??'gray'}]}>
        <Text style={{color:titleColor}}>{title}</Text>
       </View> 
    </Pressable>      
    )
}

export default CustomClickableButton

const styles = StyleSheet.create({
  button:{
    justifyContent:'center',
    alignItems:'center',
    paddingHorizontal:20,
    height:60,
    borderWidth:2,
    borderRadius:10}
})
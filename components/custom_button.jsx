import { StyleSheet, Text, View,Image } from 'react-native'
import React from 'react'
import Xspacer from './xspacer'

const CustomButton = ({btnColor,borderColor,prefixImg,title}) => {
  return (
    <View style={[styles.button,{backgroundColor:btnColor??'transparent',borderColor:borderColor??btnColor??'gray'}]}>
      <Image source={prefixImg} style={{ height:35,width:35,}}/>
      <Xspacer width={40}/>
      <Text style={{fontWeight:'bold',fontSize:15}}>{title}</Text>
    </View>
  )
}

export default CustomButton

const styles = StyleSheet.create({
  button:{
    flexDirection:'row',
    alignItems:'center',
    paddingHorizontal:20,
    height:60,
    borderWidth:2,
    borderRadius:10}
})
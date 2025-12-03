import { StyleSheet, Text, View,Image,TextInput,Pressable } from 'react-native'
import React, { useState } from 'react'


const CustomPassWordField = ({onPress,hidePassWord ,isClicked,placeholder,borderColor='gray',prefixImage,trailingImage}) => {

  return (
    <Pressable onPress={()=>onPress()}>
        <View style={[styles.container,{borderColor:isClicked?'green':borderColor}]} >
            <View style={{flexDirection:'row',alignItems:'center'}}>
                <Image style={styles.image} source={prefixImage??''}/>
                <TextInput onPress={()=>onPress()} placeholder={placeholder}/>
            </View>
            <Pressable onPress={()=>hidePassWord()}>
                <Image style={[styles.image,{height:25,width:25}]} source={trailingImage??''}/>
            </Pressable>
            
        </View>
    </Pressable>
        
  )
}

export default CustomPassWordField

const styles = StyleSheet.create({
    container:{
        flexDirection:'row',
        justifyContent:'space-between',
        alignItems:'center',
        height:60,
        padding:10,
        borderWidth:2,
        borderRadius:10},
    image:{
        height:30,
        width:30
    }, 
})
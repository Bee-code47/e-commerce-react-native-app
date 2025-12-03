import { StyleSheet, Text, View, Image} from 'react-native'
import React from 'react'
import womanImage from '../assets/image/woman.png'
import Xbutton from '../components/button'
import { Colours } from '../constants/colors'
// import { Link } from 'expo-router'


const AuthPage = () => {
  return (
    <View style={{backgroundColor:'#c4c5c8',flex:1,justifyContent:'center',alignItems:'center'}}>
      <Image style={styles.image} source={womanImage}/>
      <View style={styles.box}>
        <Text style={{fontSize:20,fontWeight:'bold'}}>Welcome to Dipstore</Text>
        <Text style={styles.text}>
          Get all your outfit at affordable prices with token delevery fee
        </Text>
        <View style={{flex:1,}}></View>
        <View style={{flexDirection:'row',justifyContent:'space-between'}}>
          
          <Xbutton text='Sign in' backgroundColor='#c4c5c8' textColor={Colours.xbackgroundColor} href={'/sign_in_page'} />
          <Xbutton text='Get Started' backgroundColor={Colours.xbackgroundColor} textColor='white' href={'/sign_up_page'}/> 
        </View>
      </View>
    </View>
  )
}

export default AuthPage

const styles = StyleSheet.create({
  image:{
    flex:1,
    resizeMode:'cover'
  },
  box:{
    position:'absolute',
    bottom:50,
    height:400,
    width:400,
    borderRadius:25,
    backgroundColor:'white',
    
    padding:20,
    zIndex:1
  },
  text:{
    textAlign:'center',
    fontSize:15,
    color:'grey',
    fontWeight:'700'
  }
})
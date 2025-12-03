import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { Link } from 'expo-router'

const Home = () => {
  return (
    <View style={styles.container}>
      <View style={{flex:0.9,justifyContent:'center',alignItems:'center'}}>
        <Text style={styles.dipstore}>Dipstore.</Text>
      </View>
      
      <View style={{alignItems:'flex-end'}}>
        <Link href='/auth_page'>
        <View style={[styles.button]}>
          <Text style={styles.next}>NEXT</Text>
        </View>
        </Link>
      </View>
      
      
    </View>
  )
}

export default Home

const styles = StyleSheet.create({
  container:{
    flex:1,
    backgroundColor:'#075f47',
    padding:20
  },
  next:{
    color:'#fde3cc',
    fontSize:20,
    fontWeight:'bold',
    alignItems:'center'
  },
  dipstore:{
    color:'#fde3cc',
    fontSize:20,
    fontWeight:'bold'
  },
  button:{
    height:50,
    width:80,
    justifyContent:'center',
    alignItems:'center',
    marginRight:20,
    borderRadius:10,
    borderWidth:2,
    borderColor:'#fde3cc',


    

  }



})
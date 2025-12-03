import { Tabs } from "expo-router";

import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { Colours } from "../../constants/colors";
import Ionicons from "@react-native-vector-icons/ionicons";

const DashboardLayout = () => {
  return (
    <Tabs  screenOptions={{headerShown:false,tabBarActiveTintColor:Colours.xbackgroundColor,tabBarInactiveTintColor:'gray'}}>
        <Tabs.Screen name="home" options={{title:'Home', tabBarIcon:({focused})=>(
          <Ionicons size={24} name={focused?'home-sharp':'home-outline'} color={focused?Colours.xbackgroundColor:'gray'}/>
        )}}/>
        <Tabs.Screen name="search" options={{title:'Search', tabBarIcon:({focused})=>(
          <Ionicons size={24} name={focused?'search':'search-outline'} color={focused?Colours.xbackgroundColor:'gray'}/>
        )}}/>
        <Tabs.Screen name="cart" options={{title:'Cart', tabBarIcon:({focused})=>(
          <Ionicons size={24} name={focused?'cart':'cart-outline'} color={focused?Colours.xbackgroundColor:'gray'}/>
        )}}/>
        <Tabs.Screen name="profile" options={{title:'Profile', tabBarIcon:({focused})=>(
          <Ionicons size={24} name={focused?'person':'person-outline'} color={focused?Colours.xbackgroundColor:'gray'}/>
        )}}/>
    </Tabs>
  )
}

export default DashboardLayout

const styles = StyleSheet.create({})
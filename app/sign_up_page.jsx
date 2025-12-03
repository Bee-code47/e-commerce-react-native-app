import { StyleSheet, Text, View } from 'react-native'
import React, { useState } from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import Yspacer from '../components/yspacer'
import CustomTextField from '../components/custom_textfield'
import CustomButton from '../components/custom_button'
import CustomClickableButton from '../components/custom_clickable_button'
import Divider from '../components/divider'
import { Colours } from '../constants/colors'
import GoogleIcon from '../assets/image/google_icon.png'
import faceBookIcon from '../assets/image/facebook_icon.png'
import mail from '../assets/image/mail.png'
import mailGrn from  '../assets/image/mail-grn.png'
import lock from '../assets/image/lock.png'
import lockGrn from '../assets/image/lock-grn.png'
import hide from '../assets/image/hide.png'
import person from '../assets/image/person.png'
import visible from '../assets/image/visible.png'
import personGrn from '../assets/image/person-grn.png'
import Xspacer from '../components/xspacer'
import CustomPassWordField from '../components/custom_passwordfield'
import { Link } from 'expo-router'

const SignUpPage = () => {
  const [inputFocus,setInputFocus]=useState(0)
  const [passWordVisibility,setPassWordVisibility]=useState(false)
  return (
    <View style={styles.container} >
      <SafeAreaView>
        <View style={{padding:20}}>
          <Text style={styles.text1}>Let's Get Started</Text>
          <Yspacer height={10}/>
          <Text style={{color:'gray'}}>Create an account to continue</Text>
          <Yspacer height={40}/>
          <CustomTextField placeholder={'Username'}isClicked={inputFocus==1} prefixImage={inputFocus!=1?person:personGrn} onPress={()=>setInputFocus(1)}/>
          <Yspacer height={10}/>
          <CustomTextField placeholder={'Email'}isClicked={inputFocus==2} prefixImage={inputFocus!=2?mail:mailGrn} onPress={()=>setInputFocus(2)}/>
          <Yspacer height={10}/>
          <CustomPassWordField placeholder={'Password'}isClicked={inputFocus==3} hidePassWord={()=>setPassWordVisibility(!passWordVisibility)} prefixImage={inputFocus!=3?lock:lockGrn} trailingImage={passWordVisibility?hide:visible} onPress={()=>setInputFocus(3)}/>
          <Yspacer height={20}/>
          <CustomClickableButton title={'Continue'} btnColor={Colours.xbackgroundColor}/>
          <Yspacer height={40}/>
          <View style={{flexDirection:'row',alignItems:'center'}}>
            <Divider/>
            <Text style={{color:'gray', marginHorizontal:5}}>Or continue with</Text>
            <Divider/>
          </View>
          <Yspacer height={40}/>
          <CustomButton prefixImg={GoogleIcon} title={'Continue with Google'}/>
          <Yspacer/>
          <CustomButton prefixImg={faceBookIcon} title={'Continue with FaceBook'}/>
          <Yspacer height={200}/>
          <View style={{flexDirection:'row',justifyContent:'center'}}>
            <Text style={{fontSize:15}}>Already have an account?  </Text>
            <Link href={'/sign_in_page'}>
              <Text style={{color:Colours.xbackgroundColor,fontSize:15,fontWeight:'bold'}}>Sign In</Text>
            </Link>
          </View>
        </View>
      </SafeAreaView>     
    </View>
  )
}

export default SignUpPage

const styles = StyleSheet.create({
  container:{
    flex:1,
    justifyContent:'start',
  },
  text1:{
    fontSize:20,
    fontWeight:'bold'
  },
})
import { StyleSheet, Text, View,} from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context' 
import { Colours } from '../constants/colors'
import Yspacer from '../components/yspacer'
import Xspacer from '../components/xspacer'
import Divider from '../components/divider'
import CustomButton from '../components/custom_button'
import GoogleIcon from '../assets/image/google_icon.png'
import faceBookIcon from '../assets/image/facebook_icon.png'
import mail from '../assets/image/mail.png'
import mailGrn from  '../assets/image/mail-grn.png'
import lock from '../assets/image/lock.png'
import lockGrn from '../assets/image/lock-grn.png'
import hide from '../assets/image/hide.png'
import correct from '../assets/image/correct.png'
import visible from '../assets/image/visible.png'
import CustomClickableButton from '../components/custom_clickable_button'
import CustomTextField from '../components/custom_textfield'
import CustomPassWordField from '../components/custom_passwordfield'
import { useState } from 'react'
import { Link } from 'expo-router'

const SignInPage = () => {
  const [inputFocus,setInputFocus]=useState(0)
  const [passWordVisibility,setPassWordVisibility]=useState(false)
  return (
    
    <View style={styles.container}>
      <SafeAreaView>
        <View style={{padding:20}}>
          <Text style={styles.text1}>Please Sign in</Text>
          <Yspacer/>
          <Text >
            Enter your dipstore account details for identification
          </Text>
          <Yspacer height={40}/>
          <CustomTextField onPress={()=>setInputFocus(1)} isClicked={inputFocus==1}placeholder={'enter your email'}prefixImage={inputFocus!=1?mail:mailGrn}trailingImage={correct}/>
          <Yspacer/>
          <CustomPassWordField onPress={()=>setInputFocus(2)} isClicked={inputFocus==2}hidePassWord={()=>setPassWordVisibility(!passWordVisibility)} placeholder={'enter your password'}prefixImage={inputFocus!=2?lock:lockGrn} trailingImage={passWordVisibility?hide:visible}/>
          <Yspacer height={10}/>
          <Text style={{textAlign:'right',color:Colours.xbackgroundColor}}>Forgot Password?</Text>
          <Yspacer/>
          <Link href={'/home'}>
            <CustomClickableButton title={'Sign in'} btnColor={Colours.xbackgroundColor}/>
          </Link>
          <Yspacer height={40}/>
          <View style={{flexDirection:'row',alignItems:'center'}}>
            <Divider/>
            <Text style={{color:'gray',marginHorizontal:5}}>Or Login with</Text>
            <Divider/>
          </View>
          <Yspacer height={40}/>
          <CustomButton prefixImg={GoogleIcon} title={'Sign in with Google'}/>
          <Yspacer/>
          <CustomButton prefixImg={faceBookIcon} title={'Sign in with FaceBook'}/>
          <Yspacer/>
          <Yspacer height={200}/>
          <View style={{flexDirection:'row',justifyContent:'center'}}>
            <Text style={{fontSize:15}}>Don't have an account?  </Text>
            <Link href={'/sign_up_page'}>
              <Text style={{color:Colours.xbackgroundColor,fontSize:15,fontWeight:'bold'}}>Sign Up</Text>
            </Link>
          </View>
        </View>
      </SafeAreaView>
    </View>
    
    
  )
}

export default SignInPage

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
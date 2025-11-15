import { View, Text, StyleSheet, Alert, SafeAreaView } from "react-native";
import React, { useState } from "react";
import { AntDesign } from "@expo/vector-icons";
import ButtonComp from "@/src/components/atoms/ButtonComp";
import { moderateScale, scale, verticalScale } from "react-native-size-matters";
import OTPInput from "@codsod/react-native-otp-input";
import Storage from 'expo-sqlite/kv-store';
import CountDown from 'react-native-countdown-component';
import { router } from "expo-router";

const VerifyOTP = () => {
  const [otp, setOTP] = useState("");

  const onPress = async () => {
    //otp verify with api,
    const otpcode = otp;
    const userNumber = Storage.getItemSync('userNumber');
    try {
      let result = await fetch('http://127.0.0.1:8000/api/user/verify',{
      method:'post',
      body: JSON.stringify({userNumber: userNumber, otpcode: otpcode}),
      headers:{'Content-Type':'application/json'
      },
    });
    result = await result.json();
    console.log(result);
    if(result.sid){
      Storage.setItemSync('access_token', result.sid);
      router.push("/(main)/index");
    }else{
      Alert.alert('error', 'server error ..' , [
      {
        text: 'Cancel',
        onPress: () => console.log('Cancel Pressed'),
        style: 'cancel',
      },
     
    ]);
    }
    
    } catch (err) {
     // console.error('Error:', err);
      Alert.alert('error', 'server error ..' , [
      {
        text: 'Cancel',
        onPress: () => console.log('Cancel Pressed'),
        style: 'cancel',
      },

    ]);
      
    }
    
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.head}>
        <AntDesign name="arrowleft" style={styles.backButton} />
        <Text style={styles.headTitle}>Enter OTP Code</Text>
      </View>
      <View style={styles.body}>
        <Text style={styles.otpSendText}>
          Code has been send to +91 11******44
        </Text>
        <OTPInput
          length={6}
          onOtpComplete={(txt: string) => setOTP(txt)}
          style={styles.otpContainer}
          inputStyle={styles.input_style}
        />
        <Text style={styles.otpSendText}>
          Resend Code in <Text style={styles.counterText}>59</Text> s
        </Text>
        <CountDown
        until={60}
        size={20}
        onFinish={() => alert('Finished')}
        digitStyle={{backgroundColor: '#FFF'}}
        digitTxtStyle={{color: '#1CC625'}}
        timeToShow={['S']}
        //timeLabels={{m: 'MM', s: 'SS'}}
      />
      </View>
      <View style={styles.footer}>
        <ButtonComp
          title="Verify"
          onPress={onPress}
          style={styles.verifyButton}
        />
      </View>
    </SafeAreaView>
  );
};
const styles = StyleSheet.create({
  container: {
    padding: moderateScale(20),
    flex: 1,
    justifyContent: "space-between",
    paddingTop: verticalScale(30),
  },

  head: {
    flexDirection: "row",
    alignItems: "center",
    gap: scale(10),
  },
  backButton: {
    fontSize: moderateScale(24),
    color: "black",
    fontWeight: "bold",
  },
  headTitle: {
    fontSize: moderateScale(20),
    color: "black",
    fontWeight: "bold",
  },

  body: {
    alignItems: "center",
    gap: verticalScale(25),
  },
  counterText: {
    color: "#00A884",
  },

  otpSendText: {
    fontSize: moderateScale(16),
    fontWeight: "400",
  },
  resendText: {},

  footer: {},
  verifyButton: {
    borderRadius: moderateScale(30),
  },
  input_style: {
    borderColor: "black",
    borderRadius: moderateScale(10),
    height: verticalScale(40),
    width: scale(40),
  },
  otpContainer: {
    gap: scale(5),
  },
});
export default VerifyOTP;

import {View, Text} from 'react-native'
import React, {useEffect, useState} from 'react'
import {Stack, Redirect} from "expo-router"
import * as SplashScreen from "expo-splash-screen";
import Storage from 'expo-sqlite/kv-store';
import store from '../redux/store';
import { Provider } from 'react-redux'


SplashScreen.preventAutoHideAsync();
const rootNavigation = ()=>{
  const [isLogin, setIsLogin] = useState(false);
  
const access_token = Storage.getItemSync('access_token');

//SplashScreen show or hide
  useEffect(() => {
    SplashScreen.hideAsync();
  }, []);

  useEffect(() => {
    // Check user is logged in
    console.log(access_token);
    if (access_token) {
      setIsLogin(true);
    }
  }, [access_token]);
  
  
  return(
      <Provider store={store}>
        <Stack screenOptions={{ headerShown: false }} />
       {isLogin ? <Redirect href={"/(main)"} /> : <Redirect href={"/(auth)"} />}
    </Provider>
      
    )
}

export default rootNavigation;
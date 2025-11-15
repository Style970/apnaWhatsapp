import React from "react";
import { Stack } from "expo-router";
import Storage from 'expo-sqlite/kv-store';
import { useSelector } from 'react-redux';

const MainStack = () => {
  // chat ke header main value ko yahan se set kiya hai redux se get karke
  //useSelector se redux ki value ko get kiya jata hai
  const  user = useSelector((state: any)=>state.user);
  
  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name='(tab)' options={{headerShown: false}}/>
      
      <Stack.Screen name='Chat/chat' options={{headerShown: true, title: user}}/>
     
      
    </Stack>
  );
};

export default MainStack;

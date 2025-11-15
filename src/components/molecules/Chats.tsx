import { View, Text, FlatList } from "react-native";
import React from "react";
import MessageCard from "./MessageCard";
import imagePath from "@/src/constants/ImagePath";
import {router} from "expo-router";
import { addUser } from '@/src/redux/usersSlice';
import { useSelector, useDispatch } from 'react-redux';

const Chats = () => {
  //redux main value ko update karne ke liye useDispatch ka paryog kiya jata hai
  const dispatch = useDispatch();
  
  const onPressFunction = (userName)=>{
  // yahan se update kiya gya hai  
    dispatch(addUser(userName));
    
    router.navigate({
      pathname: "Chat/chat",
    })
    
  }
  
  const data = [
    {
      image: imagePath.logo,
      name: "Md sher Khan",
      message: "Hello How are you",
      time: "5:27 am",
      messageCount: 1,
      onPress: onPressFunction,
    },
    {
      image: imagePath.logo,
      name: "Akram",
      message: "Hello How are you",
      time: "5:27 am",
      messageCount: 1,
      onPress: onPressFunction,
    },
    {
      image: imagePath.logo,
      name: "Asraf",
      message: "Hello How are you",
      time: "5:27 am",
      messageCount: 0,
      onPress: onPressFunction,
    },
  ];
  return (
    <View style={{ flex: 1 }}>
      <FlatList
        data={data}
        renderItem={({ item }) => {
          return (
            <MessageCard
              name={item?.name}
              message={item?.message}
              image={item?.image}
              time={item?.time}
              count={item?.messageCount}
              onPress={() => item?.onPress(item?.name)}
            />
          );
        }}
      />
    </View>
  );
};

export default Chats;

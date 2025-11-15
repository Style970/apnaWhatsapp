import { View, Text, FlatList, StyleSheet } from "react-native";
import React from "react";
import MessageCard from "./MessageCard";
import imagePath from "@/src/constants/ImagePath";
import { Feather, FontAwesome, Ionicons } from "@expo/vector-icons";
import { moderateScale } from "react-native-size-matters";

const Calls = () => {
  const data = [
    {
      image: imagePath.logo,
      name: "Vishal Chaturvedi",
      message: "today, 2:00 pm",
      rightIcon: <FontAwesome name="video-camera" style={styles.callIcon} />,
      messageLeftIcon: (
        <Feather name="arrow-up-right" style={styles.messageRightIcon} />
      ),
    },
    {
      image: imagePath.logo,
      name: "Sray",
      message: "26 June, 11:04 pm",
      rightIcon: <Ionicons name="call" style={styles.callIcon} />,
      messageLeftIcon: (
        <Feather
          name="arrow-down-left"
          style={[styles.messageRightIcon, { color: "red" }]}
        />
      ),
    },
    {
      image: imagePath.logo,
      name: "Gufran",
      message: "26 June, 11:03 pm",
      rightIcon: <FontAwesome name="video-camera" style={styles.callIcon} />,
      messageLeftIcon: (
        <Feather
          name="arrow-down-left"
          style={[styles.messageRightIcon, { color: "red" }]}
        />
      ),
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
              rightIcon={item?.rightIcon}
              messageLeftIcon={item?.messageLeftIcon}
            />
          );
        }}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  callIcon: {
    color: "#008069",
    fontSize: moderateScale(20),
  },
  messageRightIcon: {
    fontSize: moderateScale(15),
    color: "#008069",
  },
});
export default Calls;

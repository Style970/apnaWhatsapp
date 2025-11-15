import { View, Text, FlatList, StyleSheet } from "react-native";
import React from "react";
import MessageCard from "./MessageCard";
import imagePath from "@/src/constants/ImagePath";
import { moderateScale, scale, verticalScale } from "react-native-size-matters";
import { Ionicons } from "@expo/vector-icons";

const Status = () => {
  const data = [
    {
      image: imagePath.logo,
      name: "Vishal Chaturvedi",
      message: "10 minutes ago",
    },
    {
      image: imagePath.logo,
      name: "Sray",
      message: "Today, 7:29 am",
    },
    {
      image: imagePath.logo,
      name: "Gufran",
      message: "Yesterday, 11:11 pm",
    },
  ];
  return (
    <View style={{ flex: 1, gap: 10 }}>
      <MessageCard
        name={"CodSod"}
        message={"Tap to add status update"}
        image={imagePath.logo}
        logoComponent={
          <View style={styles.logoComponentContainer}>
            <Ionicons
              name="add-outline"
              size={moderateScale(20)}
              color="black"
            />
          </View>
        }
      />

      <FlatList
        data={data}
        renderItem={({ item }) => {
          return (
            <MessageCard
              name={item?.name}
              message={item?.message}
              image={item?.image}
            />
          );
        }}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  logoComponentContainer: {
    width: moderateScale(25),
    height: moderateScale(25),
    borderRadius: moderateScale(50),
    backgroundColor: "#008069",
    position: "absolute",
    bottom: verticalScale(-5),
    right: scale(-5),
    borderWidth: 2,
    borderColor: "black",
  },
});

export default Status;

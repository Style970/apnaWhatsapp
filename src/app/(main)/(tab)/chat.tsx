import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import React, { useState } from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import Chats from "@/src/components/molecules/Chats";
import Status from "@/src/components/molecules/Status";
import Calls from "@/src/components/molecules/Calls";
import { moderateScale, scale, verticalScale } from "react-native-size-matters";
import { StatusBar } from "expo-status-bar";
import { AntDesign, Entypo, Feather } from "@expo/vector-icons";

const Main = () => {
  const [currentPage, setCurrentPage] = useState("chat");

  const ActivePage = () => {
    switch (currentPage) {
      case "chat":
        return <Chats />;
      case "status":
        return <Status />;
      case "calls":
        return <Calls />;
      default:
        return <Chats />;
    }
  };

  const WhatsAppHeader = () => {
    return (
      <View style={styles.whatsappHeaderStyle}>
        <Text style={styles.whatsappText}>WhatsApp</Text>
        <View style={styles.iconContainer}>
          
          <Feather name="search" style={styles.headerIcon} onPress={()=> alert('Search')}/>
          <Entypo name="dots-three-vertical" style={styles.headerIcon}
          onPress={()=> alert('Setting')}
          />
        </View>
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar backgroundColor="#008069" style="light" />
      <WhatsAppHeader />
      <View style={styles.topBarContainer}>
        {["chat", "status", "calls"].map((item, index) => {
          return (
            <TouchableOpacity
              key={index}
              onPress={() => setCurrentPage(item)}
              style={[
                styles.topBarButton,
                item == currentPage && { borderColor: "white" },
              ]}
            >
              <Text style={styles.topBarText}>{item}</Text>
            </TouchableOpacity>
          );
        })}
      </View>
      {ActivePage()}
    </SafeAreaView>
  );
};
const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  topBarContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingHorizontal: scale(12),
    backgroundColor: "#008069",
    gap: scale(10),
  },
  topBarButton: {
    flex: 1,
    alignItems: "center",
    borderBottomWidth: 3,
    paddingBottom: verticalScale(10),
    borderColor: "#008069",
  },
  topBarText: {
    fontSize: moderateScale(14),
    fontWeight: "bold",
    color: "white",
    textTransform: "uppercase",
  },
  headerIcon: {
    fontSize: moderateScale(24),
    color: "white",
  },
  whatsappHeaderStyle: {
    backgroundColor: "#008069",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: scale(15),
    paddingBottom: verticalScale(17),
    paddingTop: verticalScale(10),
  },
  iconContainer: {
    flexDirection: "row",
    gap: scale(10),
  },
  whatsappText: {
    fontSize: moderateScale(20),
    fontWeight: "bold",
    color: "white",
  },
});
export default Main;

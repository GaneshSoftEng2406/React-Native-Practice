import { View, Text } from "react-native";
import React from "react";

const EventLoop = () => {
  console.log("Start---->");

  setTimeout(() => {
    console.log("Macro Task--->");
  }, 0);

  Promise.resolve().then(() => {
    console.log("Micro Task--->");
  });

  console.log("End---->");

  return (
    <View>
      <Text></Text>
    </View>
  );
};

export default EventLoop;

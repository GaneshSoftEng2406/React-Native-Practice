import { View, Text } from "react-native";
import React from "react";

const SpliceSlice = () => {
  const data = ["Amar", "akbar", "Anthony", "Pran"];

  console.log("data--->", data);

  const sliceData = data.slice(1, 3);
  console.log("sliceData--->", sliceData);

  data.splice(1, 0, "Ranjeet");
  console.log("spliceData--+->", data);

  data.splice(1, 2, "Kamal");
  
  console.log("spliceData--Delete-->", data);

  return (
    <View>
      <Text>Hello slice splice</Text>
    </View>
  );
};

export default SpliceSlice;

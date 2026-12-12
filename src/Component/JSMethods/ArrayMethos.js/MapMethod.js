import React from "react";
import { Text, View } from "react-native";

const MapMethod = () => {
  const names = ["Amar", "Akbar", "Anthony", "Pran"];
  const nameItems = names.map((name, index) => (
    <Text key={name}>
      {index + 1}. {name}
    </Text>
  ));

  return <View>{nameItems}</View>;
};

export default MapMethod;

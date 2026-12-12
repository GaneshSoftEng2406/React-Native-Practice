import { View, Text } from "react-native";
import GetApi from "./Component/APIs/GetApi";
import EventLoop from "./Component/JSMethods/EventLoop";
import SpliceSlice from "./Component/JSMethods/ArrayMethos.js/SpliceSlice";

const App = () => {
  return (
    <View>
      <Text>Hello App.Js</Text>
      {/* <GetApi /> */}
      {/* <EventLoop /> */}
      <SpliceSlice />
    </View>
  );
};

export default App;

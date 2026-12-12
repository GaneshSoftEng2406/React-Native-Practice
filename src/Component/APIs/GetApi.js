import { View, Text, FlatList } from "react-native";
import { useEffect, useState } from "react";
import apiJsonData from "./Api.json";

const GetApi = () => {
  //   console.log("====apiJsonData===>", apiJsonData);
  const [apiData, setApiData] = useState([]);
  useEffect(() => {
    callApi();
  }, []);

  const callApi = async () => {
    const apiUrl = "https://jsonplaceholder.typicode.com/posts";
    let response = await fetch(apiUrl);
    response = await response.json();
    // console.log("print api data===>", response);
    setApiData(response);
    // apiJsonData
  };

  return (
    <View>
      <Text>GetApi</Text>
      <FlatList
        data={apiData}
        renderItem={({ item }) => (
          <View>
            <Text style={{ fontSize: 18 }}>{item.id}</Text>
            <Text style={{ fontSize: 20 }}>{item.title}</Text>
          </View>
        )}
      />
    </View>
  );
};

export default GetApi;

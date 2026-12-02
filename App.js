import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Provider } from './src/context/PostContext';
import { TouchableOpacity } from "react-native";
import { AntDesign, FontAwesome5 } from "@expo/vector-icons";
import ShowPage from "./src/screens/ShowPage";
import HomePage from "./src/screens/HomePage";
import AddPostPage from "./src/screens/AddPostPage";
import EditPost from "./src/screens/EditPost";

const Stack = createNativeStackNavigator();

const App = () =>{
  return(
    <NavigationContainer>
      <Stack.Navigator initialRouteName='Home' screenOptions={{ title: 'Blog' }}>
        <Stack.Screen name='Home' component={HomePage} options={({navigation}) => ({
          headerRight: () => (
            <TouchableOpacity onPress={() => navigation.navigate('Add')}>
              <AntDesign name="file-add" size={24} color="black" />
            </TouchableOpacity>
          ),
        })}/>
        <Stack.Screen name='Show' component={ShowPage} options={({navigation, route}) => ({
          headerRight: () => (
            <TouchableOpacity onPress={() => navigation.navigate('Edit', {id: route.params.id})}>
              <FontAwesome5 name="edit" size={24} color="black" />
            </TouchableOpacity>
          ),
        })} />
        <Stack.Screen name='Add' component={AddPostPage} />
        <Stack.Screen name='Edit' component={EditPost} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

export default () => {
  return(
    <Provider>
      <App/>
    </Provider>
  );
}

import { NavigationContainer } from "@react-navigation/native";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import SwiggyScreen from "../screens/Swiggy";
import OtherScreen from "../screens/OtherScreen";
import { Entypo } from "react-native-vector-icons";
import { FontAwesome6 } from "react-native-vector-icons";
import { FontAwesome } from "react-native-vector-icons";
import { MaterialIcons } from "react-native-vector-icons";
import { MaterialDesignIcons } from "react-native-vector-icons";
import RightHeader from "../component/RightHeader";
import LeftHeader from "../component/LeftHeader";

function Routes() {
  const BottomTab = createBottomTabNavigator();
  return (
    <NavigationContainer>
      <BottomTab.Navigator
        screenOptions={{
          tabBarActiveTintColor: "#ff5e1a",
          tabBarInactiveTintColor: "black",
          tabBarPressColor: "transparent",
          headerStyle: {
            backgroundColor: "#F5C2B8",
            elevation: 0,
            shadowOpacity: 0,
            borderBottomWidth: 0,
          },
        }}
      >
        <BottomTab.Screen
          name="Swiggy"
          options={{
            tabBarIcon: ({ color }) => (
              <Entypo name="home" size={20} color={color} />
            ),
            headerTitle: "",
            headerRight: () => <RightHeader />,
            headerLeft: () => <LeftHeader />,
          }}
          component={SwiggyScreen}
        />
        <BottomTab.Screen
          name="Food"
          options={{
            tabBarIcon: ({ color }) => (
              <FontAwesome6 name="bowl-food" size={20} color={color} />
            ),
          }}
          component={OtherScreen}
        />
        <BottomTab.Screen
          name="Instamart"
          options={{
            tabBarIcon: ({ color }) => (
              <FontAwesome name="shopping-bag" size={20} color={color} />
            ),
          }}
          component={OtherScreen}
        />
        <BottomTab.Screen
          name="Dineout"
          options={{
            tabBarIcon: ({ color }) => (
              <MaterialIcons name="dinner-dining" size={20} color={color} />
            ),
          }}
          component={OtherScreen}
        />
        <BottomTab.Screen
          name="Card"
          options={{
            tabBarIcon: ({ color }) => (
              <FontAwesome name="credit-card-alt" size={20} color={color} />
            ),
          }}
          component={OtherScreen}
        />
        <BottomTab.Screen
          name="Snack"
          options={{
            tabBarIcon: ({ color }) => (
              <FontAwesome name="credit-card-alt" size={20} color={color} />
            ),
          }}
          component={OtherScreen}
        />
      </BottomTab.Navigator>
    </NavigationContainer>
  );
}

export default Routes;

import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";

import Liste from "./Liste";
import Detay from "./Detay";
import Kaydedilenler from "./Kaydedilenler";

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

function AnaEkran() {
  return (
    <Tab.Navigator>
      <Tab.Screen name="Liste" component={Liste} />

      <Tab.Screen name="Kaydedilenler" component={Kaydedilenler} />
    </Tab.Navigator>
  );
}

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen
          name="AnaEkran"
          component={AnaEkran}
          options={{ headerShown: false }}
        />

        <Stack.Screen name="Detay" component={Detay} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

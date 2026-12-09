import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import Liste from "./Liste";
import Detay from "./Detay";

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen
          name="Liste"
          component={Liste}
        />
        <Stack.Screen
          name="Detay"
          component={Detay}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
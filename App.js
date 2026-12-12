import { useState, useEffect } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";

import Liste from "./Liste";
import Detay from "./Detay";
import Kaydedilenler from "./Kaydedilenler";

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

function AnaEkran({ savedElements }) {
  return (
    <Tab.Navigator>
      <Tab.Screen name="Liste" component={Liste} />

      <Tab.Screen name="Kaydedilenler">
        {(props) => <Kaydedilenler {...props} savedElements={savedElements} />}
      </Tab.Screen>
    </Tab.Navigator>
  );
}

export default function App() {
  const [savedElements, setSavedElements] = useState([]);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    async function loadSavedElements() {
      try {
        const data = await AsyncStorage.getItem("savedElements");

        if (data !== null) {
          setSavedElements(JSON.parse(data));
        }

        setIsLoaded(true);
      } catch (error) {
        console.log(error);
      }
    }

    loadSavedElements();
  }, []);

  useEffect(() => {
    if (isLoaded) {
      AsyncStorage.setItem(
        "savedElements",
        JSON.stringify(savedElements),
      ).catch((error) => console.log(error));
    }
  }, [savedElements, isLoaded]);

  function toggleSave(element) {
    if (!isLoaded) return;

    const isSaved = savedElements.some(
      (item) => item.number === element.number,
    );

    if (isSaved) {
      setSavedElements(
        savedElements.filter((item) => item.number !== element.number),
      );
    } else {
      setSavedElements([...savedElements, element]);
    }
  }

  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen name="AnaEkran" options={{ headerShown: false }}>
          {() => <AnaEkran savedElements={savedElements} />}
        </Stack.Screen>

        <Stack.Screen name="Detay">
          {(props) => (
            <Detay
              {...props}
              savedElements={savedElements}
              toggleSave={toggleSave}
            />
          )}
        </Stack.Screen>
      </Stack.Navigator>
    </NavigationContainer>
  );
}

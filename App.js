import { StatusBar } from "expo-status-bar";
import { StyleSheet, Text, View, FlatList, Button } from "react-native";
import { useState, useEffect } from "react";

export default function App() {
  const [elements, setElements] = useState([]);
  const [visibleCount, setVisibleCount] = useState(10);
  useEffect(() => {
    fetch(
      "https://raw.githubusercontent.com/Bowserinator/Periodic-Table-JSON/master/PeriodicTableJSON.json",
    )
      .then((response) => response.json())
      .then((data) => {
        const filtered = data.elements.filter(
          (element) => element.period === 6 || element.period === 7,
        );

        setElements(filtered);
      })
      .catch((error) => console.log(error));
  }, []);
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Periyodik Tablo</Text>
      <Text>Element sayisi: {elements.length}</Text>
      <Text>6. ve 7. Periyot Elementleri</Text>
      <FlatList
        data={elements.slice(0, visibleCount)}
        keyExtractor={(item) => item.number.toString()}
        renderItem={({ item }) => (
          <Text>
            {item.number} - {item.symbol} - {item.name}
          </Text>
        )}
        ListFooterComponent={
          visibleCount < elements.length ? (
            <Button
              title="Daha fazla"
              onPress={() => setVisibleCount(visibleCount + 10)}
            />
          ) : null
        }
      />
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    alignItems: "center",
    paddingTop: 70,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    color: "black",
  },
});

import { StatusBar } from "expo-status-bar";
import {
  StyleSheet,
  Text,
  View,
  FlatList,
  Button,
  TextInput,
  TouchableOpacity,
} from "react-native";
import { useState, useEffect } from "react";

export default function Liste({ navigation }) {
  const [elements, setElements] = useState([]);
  const [visibleCount, setVisibleCount] = useState(10);
  const [search, setSearch] = useState("");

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

  const filteredElements = elements.filter(
    (element) =>
      element.name.toLowerCase().includes(search.toLowerCase()) ||
      element.symbol.toLowerCase().includes(search.toLowerCase()),
  );
  const categoryColors = {
    "alkali metal": "#dbeafe",
    "alkaline earth metal": "#fef3c7",
    lanthanide: "#dcfce7",
    actinide: "#fecaca",
    "transition metal": "#f3e8ff",
    "post-transition metal": "#fed7aa",
    metalloid: "#ccfbf1",
    "noble gas": "#fbcfe8",
    "diatomic nonmetal": "#e9d5ff",
    "polyatomic nonmetal": "#fef08a",
    "unknown, probably transition metal": "#e5e7eb",
    "unknown, probably post-transition metal": "#cbd5e1",
    "unknown, probably metalloid": "#bae6fd",
    "unknown, predicted to be noble gas": "#ddd6fe",
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Periyodik Tablo</Text>
      <Text>Element sayisi: {elements.length}</Text>
      <Text>6. ve 7. Periyot Elementleri</Text>

      <TextInput
        placeholder="Element ara..."
        value={search}
        onChangeText={(text) => {
          setSearch(text);
          setVisibleCount(10);
        }}
        style={styles.searchInput}
      />

      <FlatList
        style={styles.list}
        data={filteredElements.slice(0, visibleCount)}
        keyExtractor={(item) => item.number.toString()}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={[
              styles.elementRow,
              {
                backgroundColor: categoryColors[item.category] || "#eeeeee",
              },
            ]}
            onPress={() => navigation.navigate("Detay", { element: item })}
          >
            <Text style={styles.symbol}>{item.symbol}</Text>

            <Text style={styles.elementName}>{item.name}</Text>

            <Text style={styles.number}>{item.number}</Text>
          </TouchableOpacity>
        )}
        ListFooterComponent={
          visibleCount < filteredElements.length ? (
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
    paddingTop: 10,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    color: "black",
  },
  searchInput: {
    borderWidth: 1,
    borderColor: "gray",
    borderRadius: 5,
    width: "90%",
    padding: 10,
    marginVertical: 10,
  },
  elementRow: {
    flexDirection: "row",
    alignItems: "center",
    padding: 12,
    marginVertical: 4,
    borderRadius: 5,
  },

  list: {
    width: "90%",
  },

  symbol: {
    fontSize: 22,
    fontWeight: "bold",
    width: 50,
    color: "black",
  },

  elementName: {
    fontSize: 16,
    flex: 1,
    color: "black",
  },

  number: {
    fontSize: 14,
    color: "#555555",
  },
});

import {
  StyleSheet,
  Text,
  View,
  FlatList,
  TouchableOpacity,
} from "react-native";

export default function Kaydedilenler({ savedElements, navigation }) {
  return (
    <View style={styles.container}>
      <FlatList
        data={savedElements}
        keyExtractor={(item) => item.number.toString()}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.elementRow}
            onPress={() => navigation.navigate("Detay", { element: item })}
          >
            <Text style={styles.symbol}>{item.symbol}</Text>
            <Text style={styles.name}>{item.name}</Text>
            <Text>{item.number}</Text>
          </TouchableOpacity>
        )}
        ListEmptyComponent={
          <Text style={styles.empty}>Henüz kaydedilen element yok.</Text>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "white",
    padding: 15,
  },
  elementRow: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#eeeeee",
    padding: 12,
    marginVertical: 4,
    borderRadius: 5,
  },
  symbol: {
    fontSize: 22,
    fontWeight: "bold",
    width: 50,
  },
  name: {
    fontSize: 16,
    flex: 1,
  },
  empty: {
    textAlign: "center",
    marginTop: 30,
  },
});

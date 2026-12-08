import { StyleSheet, Text, View, ScrollView } from "react-native";

export default function Detay({ route }) {
  const { element } = route.params;
  return (
    <ScrollView style={styles.container}>
      <Text style={styles.symbol}>{element.symbol}</Text>

      <Text style={styles.title}>
        {element.name} - {element.number}
      </Text>

      <Text style={styles.info}>
        Atom kutlesi: {element.atomic_mass.toFixed(2)}
      </Text>

      <Text style={styles.info}>Kategori: {element.category}</Text>

      <Text style={styles.info}>Fiziksel hal: {element.phase}</Text>

      <Text style={styles.info}>
        Elektron dizilimi: {element.electron_configuration_semantic}
      </Text>

      <Text style={styles.info}>
        Kesfeden: {element.discovered_by || "Bilinmiyor"}
      </Text>

      <Text style={styles.info}>Ozet: {element.summary}</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "white",
    padding: 20,
  },

  symbol: {
    fontSize: 45,
    fontWeight: "bold",
    textAlign: "center",
  },

  title: {
    fontSize: 24,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 20,
  },

  info: {
    fontSize: 16,
    marginBottom: 15,
  },
});

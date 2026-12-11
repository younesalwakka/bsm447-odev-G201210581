import { StyleSheet, Text, ScrollView, Button } from "react-native";

export default function Detay({ route, savedElements, toggleSave }) {
  const { element } = route.params;

  const isSaved = savedElements.some((item) => item.number === element.number);

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.symbol}>{element.symbol}</Text>

      <Text style={styles.title}>
        {element.name} - {element.number}
      </Text>

      <Text style={styles.info}>
        Atom kütlesi: {element.atomic_mass.toFixed(2)}
      </Text>

      <Text style={styles.info}>Kategori: {element.category}</Text>

      <Text style={styles.info}>Fiziksel hâl: {element.phase}</Text>

      <Text style={styles.info}>
        Elektron dizilimi: {element.electron_configuration_semantic}
      </Text>

      <Text style={styles.info}>
        Keşfeden: {element.discovered_by || "Bilinmiyor"}
      </Text>

      <Text style={styles.info}>Özet: {element.summary}</Text>

      <Button
        title={isSaved ? "Kaydedilenlerden çıkar" : "Kaydet"}
        onPress={() => toggleSave(element)}
      />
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

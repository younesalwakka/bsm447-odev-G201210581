import { StyleSheet, Text, View } from "react-native";

export default function Kaydedilenler() {
  return (
    <View style={styles.container}>
      <Text>Henuz kaydedilen element yok.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "white",
    alignItems: "center",
    justifyContent: "center",
  },
});

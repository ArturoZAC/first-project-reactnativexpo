import { StatusBar } from "expo-status-bar";
import { useState } from "react";
import { StyleSheet, Text, View } from "react-native";
import FAB from "./components/FAB";

export default function App() {
  const [number, setNumber] = useState(10);

  return (
    <View style={styles.container}>
      <Text style={styles.textNumber}>{number}</Text>

      <FAB
        label="+1"
        onPress={() => setNumber((state) => state + 1)}
        onLongPress={() => setNumber(0)}
        position="right"
      />

      <FAB
        label="-1"
        onPress={() => setNumber((state) => state - 1)}
        onLongPress={() => setNumber(0)}
        position="left"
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
    justifyContent: "center",
  },

  textNumber: {
    fontSize: 120,
    fontWeight: "600",
  },
});

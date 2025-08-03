import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import { View, Text, StyleSheet } from "react-native";
import Ionicons from "@expo/vector-icons/Ionicons";
import Entypo from "@expo/vector-icons/Entypo";
export default function LeftHeader() {
  return (
    <View style={styles.headerLeftContainer}>
      <Ionicons name="paper-plane" size={18} color="#ff5e1a" />
      <Text style={styles.headerText}>Do dash</Text>
      <Entypo name="chevron-down" size={18} color="black" />
    </View>
  );
}

const styles = StyleSheet.create({
  headerLeftContainer: {
    flexDirection: "row",
    alignItems: "center",
    paddingLeft: 16,
    gap: 2,
  },
  headerText: {
    fontWeight: "900",
    fontSize: 16,
    fontFamily: "Arial",
  },
});

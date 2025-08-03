import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import { StyleSheet, View, Text } from "react-native";

export default function RightHeader() {
  return (
    <View style={styles.headerContainer}>
      <View style={styles.containerButton}>
        <Text style={styles.buttonText}>One</Text>
      </View>
      <MaterialIcons
        style={styles.accountIcon}
        name="account-circle"
        size={32}
        color="black"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  headerContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "flex-end", 
    paddingRight: 16,
    gap: 8,
  },
  containerButton: {
    backgroundColor: 'white',
    width: 60,
    paddingVertical: 6,
    borderRadius: 20,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 3,
    elevation: 4,
  },
   buttonText: {
    fontWeight: '900',
    color: '#ff5e1a',
    fontSize: 16,
  },
  accountIcon: {
    marginLeft: 4,
  },
});

import { useEffect, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  FlatList,
  ImageBackground,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { FontAwesome } from "@expo/vector-icons";
import LottieView from "lottie-react-native";
import VideoPlayer from "../component/VideoPlayer";

const dummyArray = [
  {
    title: "Food delivery",
    info: "Big birthday bash",
    id: 1,
    offer: "Live Now",
  },
  {
    title: "Instamart",
    info: "Grand festive sale",
    id: 2,
    offer: "Up to 100 off",
  },
  { title: "Dineout", info: "Dil dosti dinout", id: 3, offer: "Up to 50% off" },
  { title: "Scenes", info: "Discover event nearby", id: 4 },
];

export default function SwiggyScreen() {
  const [isVisible, setIsVisible] = useState(false);
  const renderItems = ({ item }) => {
    return (
      <View style={[styles.ListItem]}>
        {isVisible ? (
          <VideoPlayer />
        ) : (
          <ImageBackground
            source={require("../assets/animations/Pizza2.png")}
            style={styles.backgroundImage}
            imageStyle={{ borderRadius: 10 }}
          >
            <View style={styles.overlay}>
              <Text style={styles.title}>{item.title}</Text>
              <Text style={styles.info}>{item.info}</Text>
              {item.offer && <Text style={styles.offer}>{item.offer}</Text>}
            </View>
          </ImageBackground>
        )}
      </View>
    );
  };

  useEffect(() => {
    setTimeout(() => {
      setIsVisible(true);
    }, 6000);
  }, []);

  return (
    <View style={styles.mainContainer}>
      <View style={styles.container}>
        <View style={styles.orangeBg} />

        <LottieView
          source={require("../assets/animations/Birthday Gifts.json")}
          autoPlay
          loop
          style={StyleSheet.absoluteFillObject}
        />

        <View style={{ zIndex: 2 }}>
          <View style={styles.inputWrapper}>
            <Ionicons
              style={styles.icon}
              name="search"
              size={20}
              color="#999"
            />
            <TextInput style={styles.input} placeholder="Search for mango" />
            <FontAwesome
              style={styles.miceIcon}
              name="microphone"
              size={24}
              color="#ff5e1a"
            />
          </View>
        </View>
      </View>

      <View style={styles.listContainer}>
        <FlatList
          data={dummyArray}
          key={"2cols"}
          keyExtractor={(item) => item.id.toString()}
          renderItem={renderItems}
          numColumns={2}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  mainContainer: {
    flex: 1,
  },
  container: {
    paddingHorizontal: 20,
    paddingVertical: 10,
    height: "40%",
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
    overflow: "hidden",
    position: "relative",
  },
  orangeBg: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "#F5C2B8",
    zIndex: 0,
  },
  inputWrapper: {
    position: "relative",
    marginBottom: 16,
  },
  icon: {
    position: "absolute",
    left: 10,
    top: "50%",
    transform: [{ translateY: -10 }],
    zIndex: 1,
  },
  miceIcon: {
    marginRight: 4,
    position: "absolute",
    right: 10,
    top: "50%",
    transform: [{ translateY: -10 }],
    zIndex: 1,
  },
  input: {
    height: 50,
    paddingLeft: 35,
    borderColor: "#ccc",
    borderWidth: 1,
    borderRadius: 8,
    fontSize: 16,
    backgroundColor: "white",
  },
  listContainer: {
    flex: 1,
    paddingHorizontal: 10,
  },
  ListItem: {
    margin: 10,
    flex: 1,
    height: 150,
    width: 150,
    backgroundColor: "white",
    borderRadius: 14,
    elevation: 4,
  },
  titleContainer: {
    paddingHorizontal: 8,
  },
  title: {
    fontWeight: "900",
    color: "#525252",
    fontSize: 20,
    fontFamily: "sans-serif",
  },
  info: {
    fontWeight: "400",
    color: "#969696",
    fontSize: 14,
    fontFamily: "sans-serif",
  },
  offer: {
    marginTop: 4,
    fontWeight: "600",
    color: "#ff5e1a",
    backgroundColor: "rgba(245, 194, 184, 0.3)",
    paddingVertical: 1,
    paddingLeft: 4,
    borderRadius: 10,
  },

  backgroundImage: {
    height: "100%",
  },

  overlay: {
    padding: 8,
    borderRadius: 10,
  },
});

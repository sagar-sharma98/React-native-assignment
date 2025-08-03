import React, { useRef } from "react";
import { View, StyleSheet } from "react-native";
import { useVideoPlayer, VideoView } from "expo-video";
import { Video } from "expo-av";
// const videoSrc = "https://www.w3schools.com/html/mov_bbb.mp4";
// ../component/VideoPlayer.js

export default function VideoPlayer() {
  const videoRef = useRef(null);

  return (
    <View style={styles.container}>
      <Video
        ref={videoRef}
        source={{
          uri: "https://www.w3schools.com/html/mov_bbb.mp4",
        }}
        style={styles.video}
        resizeMode="cover"
        useNativeControls={false}
        isLooping
        shouldPlay
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    height: "100%",
    width: "100%",
    borderRadius: 10,
    overflow: "hidden",
  },
  video: {
    height: "100%",
    width: "100%",
  },
});

// export default function VideoPlayer() {
//   const player = useVideoPlayer(videoSrc, (player) => {
//     player.loop = true;
//     player.play();
//   });
//   return <VideoView style={styles.video} player={player} />;
// }

// const styles = StyleSheet.create({
//   video: {
//     width: "100%",
//     height: "100%",
//   },
// });

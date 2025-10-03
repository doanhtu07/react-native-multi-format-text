import { Image } from "expo-image";
import { StyleSheet } from "react-native";

import {
  BareVersionText,
  BareVersionTextClasses,
} from "@/components/multi-format-text/bare-version-text";
import ExpoVersionText from "@/components/multi-format-text/expo-version-text";
import ParallaxScrollView from "@/components/parallax-scroll-view";
import { ThemedText } from "@/components/themed-text";

export default function HomeScreen() {
  return (
    <ParallaxScrollView
      headerBackgroundColor={{ light: "#A1CEDC", dark: "#1D3D47" }}
      headerImage={
        <Image
          source={require("@/assets/images/partial-react-logo.png")}
          style={styles.reactLogo}
        />
      }
    >
      <ExpoVersionText
        dom={{ matchContents: true }}
        text="This is a link to React Native in a DOMVersionText component."
      />

      <BareVersionText
        htmlContent={`
          <p class="${BareVersionTextClasses.text}">
            This is a
            <span
              class="${BareVersionTextClasses.link}"
              data-link-id="react-native"
            >
              link to React Native</span>
            in a BareVersionText component.
          </p>
        `}
      />

      <ThemedText>Hello guys!</ThemedText>
    </ParallaxScrollView>
  );
}

const styles = StyleSheet.create({
  reactLogo: {
    height: 178,
    width: 290,
    bottom: 0,
    left: 0,
    position: "absolute",
  },
});

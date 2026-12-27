import * as React from "react";
import { Image, StyleSheet, useWindowDimensions, View } from "react-native";
import { useSharedValue } from "react-native-reanimated";
import {
  Carousel,
  Pagination,
  type CarouselRef,
} from "react-native-reanimated-carousel";

const data = [
  require("../../../assets/images/img1.png"),
  require("../../../assets/images/img2.png"),
  require("../../../assets/images/img3.png"),
];

// HomeTab's container has marginHorizontal: 17 on each side
const HORIZONTAL_MARGIN = 17;
const CAROUSEL_HEIGHT = 200;

const DOT_STYLE = { width: 8, height: 8, borderRadius: 4, backgroundColor: "#D0D0D0" };
const ACTIVE_DOT_STYLE = { width: 20, height: 8, borderRadius: 4, backgroundColor: "#333333" };

export default function HomeCarousel() {
  const { width } = useWindowDimensions();
  const carouselWidth = width - HORIZONTAL_MARGIN * 2;
  const ref = React.useRef<CarouselRef>(null);
  const progress = useSharedValue(0);

  return (
    <View style={styles.container}>
      <Carousel
        ref={ref}
        style={{ width: carouselWidth, height: CAROUSEL_HEIGHT }}
        data={data}
        loop
        autoplay
        autoplayInterval={3000}
        progress={progress}
        renderItem={({ item }) => (
          <View style={styles.slide}>
            <Image source={item} style={styles.image} resizeMode="cover" />
          </View>
        )}
      />
      <Pagination
        count={data.length}
        progress={progress}
        onPress={(index) => ref.current?.scrollTo({ index, animated: true })}
        containerStyle={styles.dots}
        dotStyle={DOT_STYLE}
        activeDotStyle={ACTIVE_DOT_STYLE}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginTop: 16,
  },
  slide: {
    flex: 1,
    borderRadius: 12,
    overflow: "hidden",
  },
  image: {
    width: "100%",
    height: "100%",
  },
  dots: {
    gap: 6,
    marginTop: 10,
    alignSelf: "center",
  },
});

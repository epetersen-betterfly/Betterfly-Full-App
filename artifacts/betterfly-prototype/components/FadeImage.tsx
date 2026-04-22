import React, { useRef } from 'react';
import { Animated, Easing, ImageProps } from 'react-native';

export default function FadeImage(props: ImageProps) {
  const opacity = useRef(new Animated.Value(0)).current;

  const handleLoad = (e: any) => {
    Animated.timing(opacity, {
      toValue: 1,
      duration: 400,
      easing: Easing.out(Easing.cubic),
      useNativeDriver: true,
    }).start();
    if (props.onLoad) props.onLoad(e);
  };

  const { style, onLoad, ...rest } = props;

  return (
    <Animated.Image
      {...rest}
      onLoad={handleLoad}
      style={[style as any, { opacity }]}
    />
  );
}

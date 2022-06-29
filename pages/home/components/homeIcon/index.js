import React, { useEffect,useRef } from 'react';
import { Animated, Easing } from 'react-native';
import Lottie from 'lottie-react-native';
import { getHeightDp } from '@size';

export default function HomeIcon(focused) {
    const animationProgress = useRef(new Animated.Value(0))
  useEffect(() => {
    // animationProgress.current = dd;
   Animated.timing(animationProgress.current, {
      toValue: 1,
      duration: 3000,
      easing: Easing.bounce,
      useNativeDriver: false,
    }).start();
    animationProgress.current = new Animated.Value(0);
  }, [focused])

  return (
     <Lottie 
     key="testlottie"
      source={require('../../home.json')}
      progress={animationProgress.current}
      style={{height:getHeightDp(90)}}

    />
  );
}
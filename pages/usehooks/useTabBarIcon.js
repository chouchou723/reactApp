import React, { useEffect, useState, useRef } from 'react';
import {
  Animated,
  Easing
} from 'react-native';
import { useNavigation } from '@react-navigation/native';


const useTabBarIcon = () => {
  const navigation = useNavigation()
  let compositeAnim = new Animated.Value(0);

  const runDong = () => {
    Animated.sequence([
      Animated.timing(compositeAnim, {
        toValue: -10,
        easing: Easing.linear,
        useNativeDriver: true
      }),

      Animated.timing(compositeAnim, {
        toValue: 0,
        easing: Easing.elastic(2),
        useNativeDriver: true
      }),
    ]).start();
  }


  React.useEffect(() => {
    const unsubscribe = navigation.addListener('tabPress', (e) => {
      // Prevent default behavior
      e.preventDefault();
      runDong()
      // alert('Default behavior prevented');
      // Do something manually
      // ...
    });

    return unsubscribe;
  }, [navigation]);

  return { compositeAnim }

}

export default useTabBarIcon
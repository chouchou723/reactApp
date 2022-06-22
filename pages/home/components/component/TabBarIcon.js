
import React, { useEffect, useState, useRef } from 'react';
import {
  Animated,
  Easing
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import Icon from 'react-native-vector-icons/Ionicons';

const TabBarIcon = ({ color, size }) => {
  const navigation = useNavigation()
  let compositeAnim = new Animated.Value(0);


  const animatedStyles = [{ translateY: compositeAnim }]

  const run = () => {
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
      run()
    });

    return unsubscribe;
  }, [navigation, compositeAnim])

  return <Animated.View style={animatedStyles} >
    <Icon name="notifications-sharp" size={size} color={color} />
  </Animated.View>
}

export default TabBarIcon
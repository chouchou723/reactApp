import React, { useEffect, useState, useRef } from 'react';
import { useNavigation } from '@react-navigation/native';
import LottieView from 'lottie-react-native';

const animal1 = require('./AnimatedJson/location.json')
const animal2 = require('./AnimatedJson/caution.json')
const animal3 = require('./AnimatedJson/fullscreen.json')
const animal4 = require('./AnimatedJson/shield.json')

const animal = {
  1: animal1,
  2: animal3,
  3: animal4,
  4: animal2
}
const AnimatedBottomTab = ({ index }) => {

  const animationRef = useRef()
  const navigation = useNavigation();

  React.useEffect(() => {
    const unsubscribe = navigation.addListener('tabPress', (e) => {
      animationRef.current.play()
    });

    return unsubscribe;
  }, [navigation]);

  return (
    <LottieView
      ref={animation => {
        animationRef.current = animation;
      }}
      loop={false}
      source={animal[index]}
      colorFilters={[
        {
          keypath: 'button',
          color: '#F00000',
        },
        {
          keypath: 'Sending Loader',
          color: '#F00000',
        },
      ]}
    />
  )
}

export default AnimatedBottomTab